export class UserResponseDTO {
  id!: number;
  username!: string;
  fullName?: string | null;
  createdAt!: Date;
}
