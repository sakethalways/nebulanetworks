export interface Project {
  id: string;
  website_name: string;
  website_url: string;
  client_name: string;
  review: string;
  about: string;
  created_at?: string;
}

export interface Profile {
  id?: number;
  about_text: string;
  profile_image_url: string;
}
