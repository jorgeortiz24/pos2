import { Module } from '@nestjs/common';
import { UploadImageService } from './upload-image.service';
import { UploadImageProvider } from './upload-image';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { ConfigModule } from '@nestjs/config';

@Module({
  providers: [UploadImageService, UploadImageProvider],
  exports: [UploadImageService, UploadImageProvider],
})
export class UploadImageModule {}
