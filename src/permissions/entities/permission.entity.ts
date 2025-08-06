import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: ['read', 'write', 'delete'],
    nullable: true,
  })
  name: 'read' | 'write' | 'delete';
}
