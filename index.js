// One local, read-only skill provider. No install hooks or model calls.
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const id = {"name": "vocational-first-lesson", "description": "高职教师给出课程、学时、学分或课堂条件，试备第一堂课、设计实训、试讲开场或复核首课评分时使用。分别核算每一步的起止与权限，分两轮发题，用学生实际交件核对每一分。改动一句再判关联项。支持只交指定片段。真实成绩、出勤与反思留空，不做整学期。"}
const folder = new URL('./skill/', import.meta.url)
const entry = new URL('SKILL.md', folder)
export const name = 'vlp-' + id.name
export const inject = ['skills']

export function apply(ctx) {
  const header = {
    ...id, provider: name, source: 'bundled',
    invocation: { userInvocable: true, modelInvocable: true },
    resourceBase: { kind: 'directory', path: fileURLToPath(folder) }
  }
  ctx.skills.registerProvider(() => ({
    name,
    async list() { return [{...header, locator: entry.href, rank: 600}] },
    async get(candidate) {
      if (candidate.name !== id.name || candidate.provider !== name) return
      const text = (await readFile(entry, 'utf8')).replace(/\r\n?/g, '\n')
      const stop = text.indexOf('\n---\n', 4)
      if (!text.startsWith('---\n') || stop < 0) throw new Error('技能入口文件不完整')
      return {...header, content: text.slice(stop + 5).trim()}
    }
  }))
}
