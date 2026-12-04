import { Body, Controller, Post, Get, UseGuards, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { CreateInquirtDto } from './dto/create-inquirt.dto.js';
import { InquiresService } from './inquires.service.js';
import { AdminGuard } from '../auth/guards/admin.guard.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { ReplyInquiryDto } from './dto/reply-inquiry.dto.js';

@Controller('inquires')
export class InquiresController {
    constructor(private readonly InquiresService: InquiresService,) { }

    @Public()
    @Post()
    createInquiry(@Body() createInquiryDto: CreateInquirtDto) {
        return this.InquiresService.create(createInquiryDto);
    }

    @Get()
    @UseGuards(AdminGuard)
    findAll() {
        return this.InquiresService.findAll();
    }

    @Patch(':id/accept')
    @UseGuards(AdminGuard)
    accept(@Param('id', ParseIntPipe) inquiryId: number) {
        return this.InquiresService.accept(inquiryId);
    }

    @Post(':id/reply')
    @UseGuards(AdminGuard)
    reply(@Param('id', ParseIntPipe) inquiryId: number, @Body() replyDto: ReplyInquiryDto) {
        return this.InquiresService.reply(inquiryId, replyDto.subject, replyDto.message);
    }
}
