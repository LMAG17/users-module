import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AssignPermissionDto } from './dto/assign-permission.dto';
import { RemovePermissionDto } from './dto/remove-permission.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { User } from './entities/user.entity';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';

// @ApiBearerAuth('jwt')
// @UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto, @CurrentUser() user: User) {
    return this.usersService.create(createUserDto, user);
  }

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.usersService.findAll(user);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.usersService.findOne(+id, user);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: User,
  ) {
    return this.usersService.update(+id, updateUserDto, user);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.usersService.remove(+id, user);
  }

  @Post('assign-permission')
  assignPermission(
    @Body() assignPermissionDto: AssignPermissionDto,
    @CurrentUser() user: User,
  ) {
    return this.usersService.assignPermission(assignPermissionDto, user);
  }

  @Post('remove-permission')
  removePermission(
    @Body() removePermissionDto: RemovePermissionDto,
    @CurrentUser() user: User,
  ) {
    return this.usersService.removePermission(removePermissionDto, user);
  }

  @Post('validate-session')
  validateSession(@CurrentUser() user: User) {
    return this.usersService.validateSession(user);
  }
}
