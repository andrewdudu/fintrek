import { createFileRoute } from '@tanstack/react-router'
import data from "./../../data/data.json"
import { ChartAreaInteractive } from '@/components/chart-area-interactive'
import { DataTable } from '@/components/data-table'
import { SectionCards } from '@/components/section-cards'

export const Route = createFileRoute('/dashboard/_layout/index/temp')({
  component: App,
  // loader: () => getUsers(),
})

// const getUsers = createServerFn({ method: "GET" }).handler(async () => {
//   return prisma.user.findMany();
// });

function App() {
  const users = Route.useLoaderData()

  return <div className="flex flex-1 flex-col">
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <SectionCards />
        <div className="px-4 lg:px-6">
          <ChartAreaInteractive />
        </div>
        <DataTable data={data} />
        {/* {users.map(user => <div key={user.id}>{user.email}</div>)} */}
      </div>
    </div>
  </div>
}
