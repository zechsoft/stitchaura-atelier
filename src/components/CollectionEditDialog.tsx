import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Collection {
  id: number;
  name: string;
  category: string;
  itemCount: number;
  priceRange: string;
  status: string;
  description: string;
  image: string;
}

interface CollectionEditDialogProps {
  collection: Collection;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedCollection: Collection) => void;
}

export const CollectionEditDialog = ({ collection, open, onOpenChange, onSave }: CollectionEditDialogProps) => {
  const [editedCollection, setEditedCollection] = useState(collection);
  const { toast } = useToast();

  // Update editedCollection when collection prop changes
  useEffect(() => {
    setEditedCollection(collection);
  }, [collection]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editedCollection);
    onOpenChange(false);
    toast({
      title: "Collection updated",
      description: "Collection has been successfully updated",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Collection</DialogTitle>
          <DialogDescription>
            Update collection details and information
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Collection Name</Label>
            <Input
              id="name"
              value={editedCollection.name}
              onChange={(e) => setEditedCollection({...editedCollection, name: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={editedCollection.category}
              onChange={(e) => setEditedCollection({...editedCollection, category: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="itemCount">Item Count</Label>
            <Input
              id="itemCount"
              type="number"
              value={editedCollection.itemCount}
              onChange={(e) => setEditedCollection({...editedCollection, itemCount: parseInt(e.target.value) || 0})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="priceRange">Price Range</Label>
            <Input
              id="priceRange"
              placeholder="e.g., $300 - $800"
              value={editedCollection.priceRange}
              onChange={(e) => setEditedCollection({...editedCollection, priceRange: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={editedCollection.status} onValueChange={(value) => setEditedCollection({...editedCollection, status: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={editedCollection.description}
              onChange={(e) => setEditedCollection({...editedCollection, description: e.target.value})}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};