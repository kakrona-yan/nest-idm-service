import { SetMetadata } from '@nestjs/common';

export const TITLE_METADATA = 'route_title';
export const Title = (title: string) => SetMetadata(TITLE_METADATA, title);
