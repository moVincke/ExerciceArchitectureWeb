export type Formation = {
  id: string;
  title: string;
  description: string;
  location: string;
  date: Date;
  tags: string[];
}

export type NewFormationCommand = {
  id: string;
  title: string;
  description: string;
  location: string;
  date: Date;
  tags: string[];
}
