export interface IUser {
  photo_url?: string;
  username?: string;
  first_name?: string;
  last_name?: string;
}

export interface IProfileTypes {
  loading: boolean;
  user?: IUser | null;
}
