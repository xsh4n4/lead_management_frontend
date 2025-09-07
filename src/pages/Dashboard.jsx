import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, UserPlus, TrendingUp, DollarSign } from 'lucide-react'
import { getLeadStats } from '@/store/slices/leadSlice'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { stats, isLoading } = useSelector((state) => state.leads)

  useEffect(() => {
    dispatch(getLeadStats())
  }, [dispatch])

  const statsCards = [
    {
      title: 'Total Leads',
      value: stats?.overview?.totalLeads || 0,
      description: 'All leads in the system',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'New Leads',
      value: stats?.overview?.newLeads || 0,
      description: 'Leads requiring attention',
      icon: UserPlus,
      color: 'text-green-600'
    },
    {
      title: 'Conversion Rate',
      value: `${stats?.conversionRate || 0}%`,
      description: 'Leads converted to customers',
      icon: TrendingUp,
      color: 'text-orange-600'
    },
    {
      title: 'Total Value',
      value: `$${(stats?.overview?.totalValue || 0).toLocaleString()}`,
      description: 'Total conversion value',
      icon: DollarSign,
      color: 'text-purple-600'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your leads today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates on your leads
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New lead created</p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Lead status updated</p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Follow-up scheduled</p>
                  <p className="text-xs text-muted-foreground">3 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lead Pipeline</CardTitle>
            <CardDescription>
              Current status distribution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { status: 'New', count: stats?.overview?.newLeads || 0, color: 'bg-blue-500' },
                { status: 'Contacted', count: stats?.overview?.contactedLeads || 0, color: 'bg-yellow-500' },
                { status: 'Qualified', count: stats?.overview?.qualifiedLeads || 0, color: 'bg-orange-500' },
                { status: 'Negotiation', count: stats?.overview?.negotiationLeads || 0, color: 'bg-purple-500' },
                { status: 'Closed Won', count: stats?.overview?.closedWonLeads || 0, color: 'bg-green-500' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm font-medium">{item.status}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

