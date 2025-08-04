import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Search, Edit, Trash2, Eye, Upload } from 'lucide-react';
import { ImageUploadDialog } from '@/components/ImageUploadDialog';
import { CollectionEditDialog } from '@/components/CollectionEditDialog';

// Mock collections data
const collections = [
  {
    id: 1,
    name: "Evening Elegance",
    category: "Evening Wear",
    itemCount: 12,
    priceRange: "$300 - $800",
    status: "Active",
    description: "Sophisticated evening gowns for special occasions",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Bridal Dreams",
    category: "Wedding",
    itemCount: 8,
    priceRange: "$800 - $2000",
    status: "Active",
    description: "Elegant wedding dresses for your special day",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Cocktail Chic",
    category: "Cocktail",
    itemCount: 15,
    priceRange: "$200 - $500",
    status: "Active",
    description: "Stylish cocktail dresses for parties and events",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Business Professional",
    category: "Formal",
    itemCount: 10,
    priceRange: "$400 - $700",
    status: "Draft",
    description: "Professional attire for business settings",
    image: "/placeholder.svg"
  }
];

const AdminCollections = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [collectionsData, setCollectionsData] = useState(collections);
  const [newCollection, setNewCollection] = useState({
    name: '',
    category: '',
    description: '',
    priceRange: ''
  });

  const filteredCollections = collectionsData.filter(collection =>
    collection.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    collection.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('New collection:', newCollection);
    setIsDialogOpen(false);
    setNewCollection({ name: '', category: '', description: '', priceRange: '' });
  };

  const handleImageUpload = (imageUrl: string) => {
    console.log('Image uploaded for collection:', selectedCollection?.name, imageUrl);
    setSelectedCollection(null);
  };

  const handleSaveCollection = (updatedCollection: any) => {
    setCollectionsData(prev => prev.map(collection => 
      collection.id === updatedCollection.id ? updatedCollection : collection
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Collections Management</h1>
          <p className="text-muted-foreground">Manage your dress collections and categories</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Collection
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Collection</DialogTitle>
              <DialogDescription>
                Add a new collection to organize your dresses
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Collection Name</Label>
                <Input
                  id="name"
                  value={newCollection.name}
                  onChange={(e) => setNewCollection({...newCollection, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={newCollection.category}
                  onChange={(e) => setNewCollection({...newCollection, category: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="priceRange">Price Range</Label>
                <Input
                  id="priceRange"
                  placeholder="e.g., $300 - $800"
                  value={newCollection.priceRange}
                  onChange={(e) => setNewCollection({...newCollection, priceRange: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newCollection.description}
                  onChange={(e) => setNewCollection({...newCollection, description: e.target.value})}
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Collection</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Collections</CardTitle>
              <CardDescription>Manage your dress collections and their details</CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search collections..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCollections.map((collection) => (
              <Card key={collection.id} className="relative">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{collection.name}</CardTitle>
                      <CardDescription>{collection.category}</CardDescription>
                    </div>
                    <Badge variant={collection.status === 'Active' ? 'default' : 'secondary'}>
                      {collection.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{collection.description}</p>
                    <div className="flex justify-between text-sm">
                      <span>Items: {collection.itemCount}</span>
                      <span className="font-medium">{collection.priceRange}</span>
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedCollection(collection);
                          setEditDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedCollection(collection);
                          setUploadDialogOpen(true);
                        }}
                      >
                        <Upload className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <ImageUploadDialog
        open={uploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        onUpload={handleImageUpload}
        title="Upload Collection Image"
        description={`Upload an image for ${selectedCollection?.name || 'this collection'}`}
      />

      {selectedCollection && (
        <CollectionEditDialog
          collection={selectedCollection}
          open={editDialogOpen}
          onOpenChange={(open) => {
            setEditDialogOpen(open);
            if (!open) setSelectedCollection(null);
          }}
          onSave={handleSaveCollection}
        />
      )}
    </div>
  );
};

export default AdminCollections;