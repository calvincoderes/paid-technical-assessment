import { database } from '../database/connection.js';
import { Milestone, CreateMilestoneData, UpdateMilestoneData } from '../models/milestone.js';

export class MilestoneRepository {
  private db = database.getDb();

  public async create(data: CreateMilestoneData): Promise<Milestone> {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO milestones (title, due_date, status)
        VALUES (?, ?, ?)
      `;
      const params = [data.title, data.due_date, data.status || 'pending'];

      this.db.run(sql, params, function(err) {
        if (err) {
          reject(err);
          return;
        }

        const selectSql = 'SELECT * FROM milestones WHERE id = ? AND deleted_at IS NULL';
        database.getDb().get(selectSql, [this.lastID], (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(row as Milestone);
        });
      });
    });
  }

  public async findAll(): Promise<Milestone[]> {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM milestones WHERE deleted_at IS NULL ORDER BY created_at ASC';

      this.db.all(sql, [], (err, rows) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(rows as Milestone[]);
      });
    });
  }

  public async findById(id: number): Promise<Milestone | null> {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM milestones WHERE id = ? AND deleted_at IS NULL';

      this.db.get(sql, [id], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row as Milestone || null);
      });
    });
  }

  public async update(id: number, data: UpdateMilestoneData): Promise<Milestone | null> {
    return new Promise((resolve, reject) => {
      const fields: string[] = [];
      const params: any[] = [];

      if (data.title !== undefined) {
        fields.push('title = ?');
        params.push(data.title);
      }
      if (data.due_date !== undefined) {
        fields.push('due_date = ?');
        params.push(data.due_date);
      }
      if (data.status !== undefined) {
        fields.push('status = ?');
        params.push(data.status);
      }

      if (fields.length === 0) {
        this.findById(id).then(resolve).catch(reject);
        return;
      }

      // Always update the updated_at field when any field is updated
      fields.push('updated_at = datetime(\'now\')');

      params.push(id);
      const sql = `UPDATE milestones SET ${fields.join(', ')} WHERE id = ? AND deleted_at IS NULL`;

      this.db.run(sql, params, function(err) {
        if (err) {
          reject(err);
          return;
        }

        if (this.changes === 0) {
          resolve(null);
          return;
        }

        const selectSql = 'SELECT * FROM milestones WHERE id = ? AND deleted_at IS NULL';
        database.getDb().get(selectSql, [id], (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(row as Milestone || null);
        });
      });
    });
  }

  public async delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE milestones SET deleted_at = datetime('now') WHERE id = ? AND deleted_at IS NULL`;

      this.db.run(sql, [id], function(err) {
        if (err) {
          reject(err);
          return;
        }
        resolve(this.changes > 0);
      });
    });
  }

  public async findByStatus(status: string): Promise<Milestone[]> {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM milestones WHERE status = ? AND deleted_at IS NULL ORDER BY created_at ASC';

      this.db.all(sql, [status], (err, rows) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(rows as Milestone[]);
      });
    });
  }
}

export const milestoneRepository = new MilestoneRepository();