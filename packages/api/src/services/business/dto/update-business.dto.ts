import { Field, InputType } from '@nestjs/graphql';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

@InputType()
export class UpdateBusinessInput {
  @Field()
  @IsUUID()
  id: string;

  @Field()
  @IsUUID()
  @IsOptional()
  owner_id: string;

  @Field()
  @IsString()
  @IsOptional()
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  logo?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cover_image?: string;

  @Field()
  @IsOptional()
  @IsUUID()
  location_id: string;

  @Field()
  @IsOptional()
  @IsUUID()
  business_type_id: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  phone?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEmail()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  website?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  instagram?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  whatsapp?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  is_verified?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}
