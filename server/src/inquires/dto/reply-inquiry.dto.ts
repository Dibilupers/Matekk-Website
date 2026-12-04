import { IsString, Length, MaxLength } from 'class-validator';

export class ReplyInquiryDto {
    @IsString()
    @Length(1, 200)
    subject: string;

    @IsString()
    @Length(1, 5000)
    message: string;
}
