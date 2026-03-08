import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateSnippetDto } from './dto/create-snippet.dto';
import { UpdateSnippetDto } from './dto/update-snippet.dto';
import { Snippet, SnippetDocument } from './schemas/snippedSchema';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, QueryFilter } from 'mongoose';
import { PaginationQueryDto } from './dto/query-snippet.dto';

@Injectable()
export class SnippetService {
  constructor(
    @InjectModel(Snippet.name)
    private readonly snippetModel: Model<Snippet>,
  ) {}

  private buildFilter(keySubStr?: string, tags?: string[]) {
    const queryFilter: QueryFilter<SnippetDocument> = {};

    if (keySubStr) {
      queryFilter.$text = { $search: keySubStr };
    }

    if (tags?.length) {
      queryFilter.tags = { $in: tags };
    }

    return queryFilter;
  }

  create(createSnippetDto: CreateSnippetDto) {
    const newSnippet = new this.snippetModel(createSnippetDto);
    return newSnippet.save();
  }

  async findAll(query: PaginationQueryDto) {
    const { page = 1, limit = 5, keySubStr, tags } = query;
    const skip = (page - 1) * limit;

    const filter = this.buildFilter(keySubStr, tags);

    const findQuery = this.snippetModel.find(
      filter,
      keySubStr ? { score: { $meta: 'textScore' } } : {},
    );

    if (keySubStr) {
      findQuery.sort({ score: { $meta: 'textScore' } });
    } else {
      findQuery.sort({ createdAt: -1 });
    }

    const [items, total] = await Promise.all([
      findQuery.skip(skip).limit(limit).lean().exec(),
      this.snippetModel.countDocuments(filter),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('Invalid Id');

    const snippet = await this.snippetModel.findById(id).lean();

    if (!snippet) throw new NotFoundException('Snippet not found');
    return snippet;
  }

  async update(id: string, updateSnippetDto: UpdateSnippetDto) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid Id');
    }

    const snippet = await this.snippetModel.findByIdAndUpdate(
      id,
      updateSnippetDto,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!snippet) {
      throw new NotFoundException('Snippet not found');
    }

    return snippet;
  }

  async remove(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('Invalid Id');

    const snippet = await this.snippetModel.findById(id).lean();

    if (!snippet) throw new NotFoundException('Snippet not found');

    return this.snippetModel.findByIdAndDelete({ _id: id });
  }
}
