import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';

@Entity('Base')
export class Base{

    @PrimaryGeneratedColumn('increment')
    id:string

    @CreateDateColumn({name:'created_at'})
    createdAt:Date

    @UpdateDateColumn({name:'updated_at'})
    updatedAt:Date

    @Column({ name: 'deleted_at', nullable: true })
    deletedAt: Date;

}
