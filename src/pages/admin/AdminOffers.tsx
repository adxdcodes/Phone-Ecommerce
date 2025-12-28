import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Percent,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useOffers, useCreateOffer, useUpdateOffer, useDeleteOffer, Offer } from '@/hooks/useOffers';
import { useAuth } from '@/contexts/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

const iconOptions = ['Percent', 'Gift', 'Tag', 'Star', 'Zap', 'Heart'];
const colorOptions = [
  { label: 'Primary', value: 'bg-primary/10 text-primary' },
  { label: 'Success', value: 'bg-success/10 text-success' },
  { label: 'Warning', value: 'bg-warning/10 text-warning' },
  { label: 'Destructive', value: 'bg-destructive/10 text-destructive' },
];

const AdminOffers = () => {
  const { signOut } = useAuth();
  const { data: offers = [], isLoading } = useOffers();
  const createOffer = useCreateOffer();
  const updateOffer = useUpdateOffer();
  const deleteOffer = useDeleteOffer();

  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'Percent',
    color: 'bg-primary/10 text-primary',
    badge: '',
    is_active: true,
  });

  const handleOpenDialog = (offer?: Offer) => {
    if (offer) {
      setEditingOffer(offer);
      setFormData({
        title: offer.title,
        description: offer.description,
        icon: offer.icon,
        color: offer.color,
        badge: offer.badge || '',
        is_active: offer.is_active,
      });
    } else {
      setEditingOffer(null);
      setFormData({
        title: '',
        description: '',
        icon: 'Percent',
        color: 'bg-primary/10 text-primary',
        badge: '',
        is_active: true,
      });
    }
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.title.trim()) {
      toast.error('Offer title is required');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Offer description is required');
      return;
    }

    try {
      if (editingOffer) {
        await updateOffer.mutateAsync({
          id: editingOffer.id,
          title: formData.title,
          description: formData.description,
          icon: formData.icon,
          color: formData.color,
          badge: formData.badge || null,
          is_active: formData.is_active,
        });
        toast.success('Offer updated successfully');
      } else {
        await createOffer.mutateAsync({
          title: formData.title,
          description: formData.description,
          icon: formData.icon,
          color: formData.color,
          badge: formData.badge || null,
          is_active: formData.is_active,
        });
        toast.success('Offer created successfully');
      }
      setIsDialogOpen(false);
      setEditingOffer(null);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save offer');
    }
  };

  const handleDelete = async (offerId: string) => {
    if (!confirm('Are you sure you want to delete this offer?')) return;

    try {
      await deleteOffer.mutateAsync(offerId);
      toast.success('Offer deleted successfully');
    } catch (error) {
      toast.error('Failed to delete offer');
    }
  };

  const toggleOfferStatus = async (offer: Offer) => {
    try {
      await updateOffer.mutateAsync({
        id: offer.id,
        is_active: !offer.is_active,
      });
      toast.success(`Offer ${offer.is_active ? 'deactivated' : 'activated'}`);
    } catch (error) {
      toast.error('Failed to update offer status');
    }
  };

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-6 h-6" />
              <span className="font-bold text-lg">Admin Panel</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  View Store
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="gap-2" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Back & Title */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Manage Offers</h1>
              <p className="text-muted-foreground mt-1">
                Create and manage promotional offers
              </p>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Offer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>
                  {editingOffer ? 'Edit Offer' : 'Create New Offer'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Offer Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Trade-In Bonus"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of the offer"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="badge">Badge Text (optional)</Label>
                  <Input
                    id="badge"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="e.g., Limited Time"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="is_active">Active</Label>
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSave} 
                    className="flex-1"
                    disabled={createOffer.isPending || updateOffer.isPending}
                  >
                    {editingOffer ? 'Save Changes' : 'Create Offer'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card variant="elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Offers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-12" />
              ) : (
                <div className="text-2xl font-bold">{offers.length}</div>
              )}
            </CardContent>
          </Card>
          <Card variant="elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Offers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-12" />
              ) : (
                <div className="text-2xl font-bold text-success">
                  {offers.filter(o => o.is_active).length}
                </div>
              )}
            </CardContent>
          </Card>
          <Card variant="elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Inactive Offers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-12" />
              ) : (
                <div className="text-2xl font-bold text-muted-foreground">
                  {offers.filter(o => !o.is_active).length}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Offers List */}
        <div className="space-y-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} variant="elevated">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <Skeleton className="w-12 h-12 rounded-xl" />
                    <div className="flex-1">
                      <Skeleton className="h-5 w-40 mb-2" />
                      <Skeleton className="h-4 w-60" />
                    </div>
                    <Skeleton className="h-9 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))
          ) : offers.length === 0 ? (
            <Card variant="elevated" className="p-12 text-center">
              <Percent className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No offers yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first promotional offer
              </p>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Offer
              </Button>
            </Card>
          ) : (
            offers.map((offer, index) => (
              <Card
                key={offer.id}
                variant="elevated"
                className="animate-fade-in-up opacity-0"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        offer.is_active ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                      }`}>
                        <Percent className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{offer.title}</h3>
                          <Badge variant={offer.is_active ? 'available' : 'secondary'}>
                            {offer.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                          {offer.badge && (
                            <Badge variant="outline">{offer.badge}</Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">
                          {offer.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleOfferStatus(offer)}
                      >
                        {offer.is_active ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenDialog(offer)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(offer.id)}
                        disabled={deleteOffer.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminOffers;
