import { IsNotEmpty, IsArray, IsString, IsEnum } from 'class-validator';
import { SnippetType } from 'src/enums/enums';

export class CreateSnippetDto {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  content: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @IsEnum(SnippetType)
  type: SnippetType;
}
