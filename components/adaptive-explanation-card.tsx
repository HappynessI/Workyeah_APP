import { Code2, Info } from "lucide-react"

export function AdaptiveExplanationCard() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      {/* Code Section */}
      <div className="border-b border-slate-200 bg-slate-50 p-3">
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-600">
          <Code2 className="h-3.5 w-3.5" />
          <span className="font-medium">user-data.ts</span>
        </div>
        <pre className="overflow-x-auto text-xs text-slate-700">
          <code>{`interface UserData {
  id: string;
  medications: Medication[];
  emergencyContacts: Contact[];
}

async function saveUserData(data: UserData) {
  return await db.users.update({
    where: { id: data.id },
    data: { medications: data.medications }
  });
}`}</code>
        </pre>
      </div>

      {/* AI Explanation Section */}
      <div className="border-l-4 border-emerald-500 bg-gradient-to-r from-emerald-50 to-teal-50/30 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
            <Info className="h-3.5 w-3.5 text-emerald-700" />
          </div>
          <span className="text-xs font-semibold text-emerald-900">给非技术成员：</span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          这段代码负责将用户信息保存到我们的数据库中。当用户在应用中更新他们的药物清单或紧急联系人时，这个函数会安全地存储这些数据，以便在需要时随时调取。
        </p>
        <div className="mt-3 flex gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-xs text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            数据存储
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-xs text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
            用户信息
          </span>
        </div>
      </div>
    </div>
  )
}
