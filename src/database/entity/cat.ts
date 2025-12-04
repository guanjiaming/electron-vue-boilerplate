import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('cat')
export default class Cat {
    @PrimaryGeneratedColumn({type: "int"})
    id: number;

    @Column()
    userId: string;

    @Column()
    name: string;
}
