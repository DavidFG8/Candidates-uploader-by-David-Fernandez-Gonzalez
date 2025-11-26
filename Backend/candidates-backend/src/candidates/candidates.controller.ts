import {
  Controller, Post, UseInterceptors, UploadedFile, Body, BadRequestException
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { CandidatesService } from './candidates.service';
import { diskStorage, memoryStorage } from 'multer';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', {
    storage: memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      if (!file.originalname.match(/\.(xlsx|xls|csv)$/)) {
        return cb(new BadRequestException('Only Excel files are allowed'), false);
      }
      cb(null, true);
    },
  }))
  async uploadCandidate(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreateCandidateDto
  ) {
    if (!file) throw new BadRequestException('file is required');

    return this.candidatesService.processExcelAndCombine(body, file.buffer);
  }
}
