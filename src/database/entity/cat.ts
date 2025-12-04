import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn} from 'typeorm';

@Entity('tb_cat')
export default class Cat {
    @PrimaryGeneratedColumn({
        type: 'int'
    })
    id!: number;

    @Column()
    userId!: string;

    @Column()
    name!: string;

    @CreateDateColumn({
        type: 'datetime',
        default: () => 'datetime(\'now\',\'localtime\')',
    })
    createTime?: Date;
}