import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

// Custom decorator to compare passwords
export function Match(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'match',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [property],
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          const relatedValue = (args.object as any)[relatedPropertyName];

          return value === relatedValue;
        },
      },
    });
  };
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @IsNotEmpty()
  studentId: string;

  @IsString()
  @IsNotEmpty()
  department: string;

  @IsString()
  @IsNotEmpty()
  yearOfStudy: string;

  @IsEmail()
  @Matches(/^[^\s@]+@softwarica\.edu$/i, {
    message: 'Please use your official campus email',
  })
  campusEmail: string;

  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/, {
    message:
      'Password must contain an uppercase letter, a number and a symbol',
  })
  password: string;

  @IsNotEmpty()
  @Match('password', {
    message: 'Passwords do not match',
  })
  confirmPassword: string;
}