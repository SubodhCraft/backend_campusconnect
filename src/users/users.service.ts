import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { User, UserDocument } from './entities/user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const {
      fullName,
      studentId,
      department,
      yearOfStudy,
      campusEmail,
      password,
      confirmPassword,
    } = createUserDto;

    // Check if passwords match
    if (password !== confirmPassword) {
      throw new ConflictException('Passwords do not match');
    }

    // Check existing email or student ID
    const existingUser = await this.userModel.findOne({
      $or: [
        { campusEmail: campusEmail.toLowerCase() },
        { studentId: studentId },
      ],
    });

    if (existingUser) {
      throw new ConflictException(
        'Campus email or Student ID already registered',
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new this.userModel({
      fullName,
      studentId,
      department,
      yearOfStudy,
      campusEmail,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // Return user without password
    return {
      message: 'Registration successful',
      user: {
        id: savedUser._id,
        fullName: savedUser.fullName,
        studentId: savedUser.studentId,
        department: savedUser.department,
        yearOfStudy: savedUser.yearOfStudy,
        campusEmail: savedUser.campusEmail,
      },
    };
  }
}