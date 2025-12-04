import { app } from 'electron';
import {DataSource} from "typeorm";
import Database from 'better-sqlite3';
import Cat from "@/database/entity/cat";


let _db: any;

function getDatabasePath() {
    const database = "genius-test.db"
    return app.getPath('userData') + '/database/' + database;
}

function createDatabase() {
    _db = new Database(getDatabasePath());
    _db.pragma('journal_mode = WAL');
}

const _dbSource = new DataSource({
    type: 'better-sqlite3',
    database: getDatabasePath(),
    entities: [Cat],
    synchronize: true,
})

_dbSource.initialize().then(() => {
    console.log("dbSource initialized");
    createDatabase();
})

export const dbSource = _dbSource;

export const db = () => _db;
