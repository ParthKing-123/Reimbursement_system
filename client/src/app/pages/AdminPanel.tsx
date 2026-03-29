import { useState } from 'react';
import { Users, Settings, TrendingUp, Shield, Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import { useApp, UserRole } from '../context/AppContext';
import { toast } from 'sonner';
import { StatCard } from '../components/StatCard';

export function AdminPanel() {
  const { users, expenses } = useApp();
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('employee');

  // Approval workflow settings
  const [autoApproveLimit, setAutoApproveLimit] = useState('100');
  const [requireManagerApproval, setRequireManagerApproval] = useState(true);
  const [requireCFOApproval, setRequireCFOApproval] = useState(false);
  const [cfoApprovalThreshold, setCFOApprovalThreshold] = useState('1000');

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.info('User creation via backend is under development');
    setIsAddUserOpen(false);
    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('employee');
  };

  const handleRemoveUser = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      toast.info('User deletion via backend is under development');
    }
  };

  const handleRoleChange = (id: string, role: UserRole) => {
    toast.info('User role update via backend is under development');
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'manager':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const totalUsers = users.length;
  const totalExpenses = expenses.length;
  const pendingApprovals = expenses.filter(e => e.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Admin Panel</h1>
        <p className="text-muted-foreground">Manage users, settings, and approval workflows</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Total Expenses"
          value={totalExpenses}
          icon={TrendingUp}
          color="success"
        />
        <StatCard
          title="Pending Approvals"
          value={pendingApprovals}
          icon={Shield}
          color="warning"
        />
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="workflow">Approval Workflow</TabsTrigger>
          <TabsTrigger value="rules">Rules & Policies</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Add, remove, and manage user roles</CardDescription>
                </div>
                <Button onClick={() => setIsAddUserOpen(true)} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Select
                          value={user.role}
                          onValueChange={(value) => handleRoleChange(user._id, value as UserRole)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="employee">Employee</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveUser(user._id, user.name)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow Configuration</CardTitle>
              <CardDescription>Configure multi-level approval processes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-0.5">
                    <Label>Manager Approval Required</Label>
                    <p className="text-sm text-muted-foreground">All expenses require manager approval</p>
                  </div>
                  <Switch checked={requireManagerApproval} onCheckedChange={setRequireManagerApproval} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="autoApprove">Auto-Approve Limit</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">$</span>
                    <Input
                      id="autoApprove"
                      type="number"
                      value={autoApproveLimit}
                      onChange={(e) => setAutoApproveLimit(e.target.value)}
                      className="max-w-32"
                    />
                    <span className="text-sm text-muted-foreground">Expenses below this amount are auto-approved</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-0.5">
                    <Label>CFO Approval Required</Label>
                    <p className="text-sm text-muted-foreground">High-value expenses require CFO approval</p>
                  </div>
                  <Switch checked={requireCFOApproval} onCheckedChange={setRequireCFOApproval} />
                </div>

                {requireCFOApproval && (
                  <div className="space-y-2 pl-4">
                    <Label htmlFor="cfoThreshold">CFO Approval Threshold</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">$</span>
                      <Input
                        id="cfoThreshold"
                        type="number"
                        value={cfoApprovalThreshold}
                        onChange={(e) => setCFOApprovalThreshold(e.target.value)}
                        className="max-w-32"
                      />
                      <span className="text-sm text-muted-foreground">and above</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-lg bg-accent/50 border-accent">
                <h4 className="font-medium mb-3">Approval Flow Visualization</h4>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 rounded bg-card border text-center">
                    <p className="text-sm font-medium">Employee Submits</p>
                  </div>
                  <div className="text-muted-foreground">→</div>
                  <div className="flex-1 p-3 rounded bg-card border text-center">
                    <p className="text-sm font-medium">Manager Reviews</p>
                  </div>
                  {requireCFOApproval && (
                    <>
                      <div className="text-muted-foreground">→</div>
                      <div className="flex-1 p-3 rounded bg-card border text-center">
                        <p className="text-sm font-medium">CFO Approves</p>
                        <p className="text-xs text-muted-foreground">&gt;${cfoApprovalThreshold}</p>
                      </div>
                    </>
                  )}
                  <div className="text-muted-foreground">→</div>
                  <div className="flex-1 p-3 rounded bg-success/10 border border-success/20 text-center">
                    <p className="text-sm font-medium text-success">Approved</p>
                  </div>
                </div>
              </div>

              <Button className="w-full">Save Workflow Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rules & Policies</CardTitle>
              <CardDescription>Configure expense policies and business rules</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Maximum Expense Amount</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">$</span>
                    <Input type="number" defaultValue="5000" className="max-w-32" />
                    <span className="text-sm text-muted-foreground">per expense</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Submission Deadline</Label>
                  <div className="flex items-center gap-2">
                    <Input type="number" defaultValue="30" className="max-w-32" />
                    <span className="text-sm text-muted-foreground">days after expense date</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-0.5">
                    <Label>Receipt Required</Label>
                    <p className="text-sm text-muted-foreground">All expenses must include a receipt</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send email updates on expense status changes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <Button className="w-full">Save Policy Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>Create a new user account with specific role permissions</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={newUserRole} onValueChange={(value) => setNewUserRole(value as UserRole)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddUser}>Add User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
