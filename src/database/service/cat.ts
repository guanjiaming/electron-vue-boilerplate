import {db, dbSource} from "@/database";
import Cat from "@/database/entity/cat";
import {dbLogger} from "@/main/logger";

// 此处只做简单示例
export function getDataText() {
    dbSource.getRepository(Cat).createQueryBuilder('cat').where({ name: 'cat' }).getOne().then((row) => {
        dbLogger.info("dbSource %o", row);
    })
    // 另一种查询方式
    db().prepare(`SELECT * FROM Cat WHERE name = ?`).get(name).then((row: Cat) => {
        dbLogger.info("db %o", row);
    })
}

export function insertDataText() {
    const userId = "1994";
    dbSource.getRepository(Cat).createQueryBuilder('cat').insert().values({
        id: +new Date(),
        userId: userId.toString(),
        name: 'cat',
    }).execute().then((row) => {
        dbLogger.info("insert %o", row);
    })
}
