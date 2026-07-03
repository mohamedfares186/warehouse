export interface IURLSearchParamOptions {
  redirect_uri: string | undefined;
  client_id: string | undefined;
  access_type: string;
  response_type: string;
  prompt: string;
  scope: string;
}
