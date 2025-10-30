import { useDashboardModel } from "./model"
import { DashboardView } from "./view"

export const Dashboard = () => {

     const methods = useDashboardModel()
    return <DashboardView {...methods} />
}