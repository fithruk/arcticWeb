import ApiService from "@/shared/lib/axios";
import {
  CreateSnippet,
  Snippet,
  SnippetListResponse,
  UpdateSnippet,
} from "../types/tipes";

class SnippetsApiService {
  private baseURL = process.env.NEXT_PUBLIC_API_URL!;
  private apiService: ApiService = new ApiService(this.baseURL);

  public getAllSnippets = async (
    page: number = 1,
    limit: number = 5,
    keyString: string = "",
    tags?: string[],
  ) => {
    return this.apiService.get<SnippetListResponse>(
      `/snippet?page=${page}&limit=${limit}&keySubStr=${keyString}&tags=${tags?.join(",")}`,
    );
  };

  public getSnippetById = async (id: string) => {
    return this.apiService.get<Snippet>(`/snippet/${id}`);
  };

  public createNewSnippet = async (snippet: CreateSnippet) => {
    return this.apiService.post<CreateSnippet>(`/snippet`, { ...snippet });
  };

  public deleteSnippetById = async (id: string) => {
    return this.apiService.delete<Snippet>(`/snippet/${id}`);
  };

  public updateSnippetById = async (id: string, payload: UpdateSnippet) => {
    return this.apiService.patch<UpdateSnippet>(`/snippet/${id}`, payload);
  };
}

const snippetApi = new SnippetsApiService();
export default snippetApi;
