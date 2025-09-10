export class UserEntity {
  id!: number;
  username!: string;
  fullName?: string | null;
  createdAt!: Date;
}
