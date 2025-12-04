import {db, dbSource} from "@/database";
import Cat from "@/database/entity/cat";
import {mainLogger} from "@/main/logger";

// 此处只做简单示例
export function getDataText() {
    const userId = "1994";
    dbSource.getRepository(Cat).createQueryBuilder('cat').where({ id: userId }).getOne().then((row) => {
        mainLogger.info(row?.name);
    })
    // 另一种查询方式
    db().prepare(`SELECT * FROM Cat WHERE id = ?`).get(userId).then((row: Cat) => {
        mainLogger.info(row?.name);
    })
}

export function insertDataText() {
    const userId = "1994";
    dbSource.getRepository(Cat).createQueryBuilder('cat').insert().values({
        id: +new Date(),
        userId: userId.toString(),
        name: 'cat2',
    }).execute().then((row) => {
        mainLogger.info(row);
    })
}
