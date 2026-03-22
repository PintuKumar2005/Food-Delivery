import React, { useState, useEffect } from 'react'
import { Search, ShoppingCart, User, Star, Clock, DollarSign, MapPin, Phone, Plus, Minus, X, Check } from 'lucide-react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { ImageWithFallback } from './components/figma/ImageWithFallback'

// Mock data
const mockRestaurants = [
  {
    id: 1,
    name: "Tony's Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    image: "https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzU3NzQ0MjU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    menu: [
      { id: 1, name: "Margherita Pizza", price: 16.99, description: "Fresh mozzarella, tomato sauce, basil", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzU3NzQwMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 2, name: "Pepperoni Pizza", price: 18.99, description: "Pepperoni, mozzarella, tomato sauce", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzU3NzQwMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 3, name: "Garlic Bread", price: 6.99, description: "Fresh baked bread with garlic butter", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzU3NzQwMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
    ]
  },
  {
    id: 2,
    name: "Burger Junction",
    cuisine: "American",
    rating: 4.2,
    deliveryTime: "20-30 min",
    deliveryFee: 3.49,
    image: "https://images.unsplash.com/photo-1644447381290-85358ae625cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NzcyMzAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    menu: [
      { id: 4, name: "Classic Burger", price: 12.99, description: "Beef patty, lettuce, tomato, onion, pickles", image: "https://images.unsplash.com/photo-1637710847214-f91d99669e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnVyZ2VyfGVufDF8fHx8MTc1NzY2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 5, name: "Chicken Deluxe", price: 14.99, description: "Grilled chicken, avocado, bacon, swiss cheese", image: "https://images.unsplash.com/photo-1637710847214-f91d99669e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnVyZ2VyfGVufDF8fHx8MTc1NzY2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 6, name: "Sweet Potato Fries", price: 5.99, description: "Crispy sweet potato fries with aioli", image: "https://images.unsplash.com/photo-1637710847214-f91d99669e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnVyZ2VyfGVufDF8fHx8MTc1NzY2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
    ]
  },
  {
    id: 3,
    name: "Sakura Sushi",
    cuisine: "Japanese",
    rating: 4.7,
    deliveryTime: "30-40 min",
    deliveryFee: 4.99,
    image: "https://images.unsplash.com/photo-1696449241254-11cf7f18ce32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzU3NzM0NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    menu: [
      { id: 7, name: "Salmon Roll", price: 8.99, description: "Fresh salmon, cucumber, avocado", image: "https://images.unsplash.com/photo-1744360515510-db7bf0f6def8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBzdXNoaSUyMHJvbGx8ZW58MXx8fHwxNzU3NzQ0MjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 8, name: "Dragon Roll", price: 12.99, description: "Eel, cucumber, avocado, spicy mayo", image: "https://images.unsplash.com/photo-1744360515510-db7bf0f6def8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBzdXNoaSUyMHJvbGx8ZW58MXx8fHwxNzU3NzQ0MjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 9, name: "Miso Soup", price: 3.99, description: "Traditional soybean soup with tofu", image: "https://images.unsplash.com/photo-1744360515510-db7bf0f6def8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBzdXNoaSUyMHJvbGx8ZW58MXx8fHwxNzU3NzQ0MjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
    ]
  },
  {
    id: 4,
    name: "Nonna's Kitchen",
    cuisine: "Italian",
    rating: 4.6,
    deliveryTime: "35-45 min",
    deliveryFee: 3.99,
    image: "https://images.unsplash.com/photo-1662197480393-2a82030b7b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGFzdGF8ZW58MXx8fHwxNzU3Njc3MjExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    menu: [
      { id: 10, name: "Spaghetti Carbonara", price: 15.99, description: "Pasta with eggs, cheese, pancetta", image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFnaGV0dGklMjBjYXJib25hcmF8ZW58MXx8fHwxNzU3NjYyOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 11, name: "Chicken Parmigiana", price: 18.99, description: "Breaded chicken with marinara and mozzarella", image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFnaGV0dGklMjBjYXJib25hcmF8ZW58MXx8fHwxNzU3NjYyOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
      { id: 12, name: "Tiramisu", price: 7.99, description: "Classic Italian dessert", image: "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFnaGV0dGklMjBjYXJib25hcmF8ZW58MXx8fHwxNzU3NjYyOTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" }
    ]
  }
]

const mockOrders = [
  { id: '12345', status: 'preparing', restaurant: "Tony's Pizza Palace", items: ['Margherita Pizza', 'Garlic Bread'], total: 23.98, estimatedTime: '25 min' },
  { id: '12344', status: 'delivered', restaurant: 'Burger Junction', items: ['Classic Burger', 'Sweet Potato Fries'], total: 21.48, estimatedTime: 'Delivered' },
]

export default function FooDoorApp() {
  const [currentView, setCurrentView] = useState('home')
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [cart, setCart] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addToCart = (menuItem, restaurantId) => {
    const existingItem = cart.find(item => item.id === menuItem.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === menuItem.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, {
        id: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: 1,
        restaurantId,
        image: menuItem.image
      }])
    }
  }

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id))
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ))
    }
  }

  const placeOrder = () => {
    setOrderPlaced(true)
    setCart([])
    setShowCheckout(false)
    setTimeout(() => {
      setOrderPlaced(false)
      setCurrentView('orders')
    }, 2000)
  }

  const filteredRestaurants = mockRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-orange-600 cursor-pointer" onClick={() => setCurrentView('home')}>
                  🚪 FooDoor
                </h1>
              </div>
            </div>

            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => setCurrentView('home')}
                  className={`px-3 py-2 rounded-md ${currentView === 'home' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Home
                </button>
                <button
                  onClick={() => setCurrentView('orders')}
                  className={`px-3 py-2 rounded-md ${currentView === 'orders' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Orders
                </button>
              </div>
            </nav>

            <div className="flex items-center space-x-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="relative">
                    <ShoppingCart className="h-4 w-4" />
                    {cartItemCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 px-1 py-0 text-xs bg-orange-600">
                        {cartItemCount}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Your Cart</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    {cart.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                    ) : (
                      <div className="space-y-4">
                        {cart.map(item => (
                          <div key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                            <ImageWithFallback 
                              src={item.image} 
                              alt={item.name} 
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold">Total: ${cartTotal.toFixed(2)}</span>
                          </div>
                          <Button 
                            className="w-full bg-orange-600 hover:bg-orange-700"
                            onClick={() => setShowCheckout(true)}
                          >
                            Checkout
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    {isLoggedIn ? 'Profile' : 'Login'}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{isLoggedIn ? 'Profile' : 'Login to FooDoor'}</DialogTitle>
                  </DialogHeader>
                  {!isLoggedIn ? (
                    <div className="space-y-4">
                      <Input placeholder="Email" type="email" />
                      <Input placeholder="Password" type="password" />
                      <Button 
                        className="w-full bg-orange-600 hover:bg-orange-700"
                        onClick={() => setIsLoggedIn(true)}
                      >
                        Login
                      </Button>
                      <p className="text-sm text-center text-gray-500">
                        Don't have an account? <span className="text-orange-600 cursor-pointer">Sign up</span>
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <User className="h-8 w-8 text-orange-600" />
                        </div>
                        <h3 className="font-medium">John Doe</h3>
                        <p className="text-sm text-gray-500">john.doe@email.com</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">123 Main St, City, State</span>
                        </div>
                        <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">(555) 123-4567</span>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => setIsLoggedIn(false)}
                      >
                        Logout
                      </Button>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-500 to-red-600 text-white">
              <div className="absolute inset-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1659353741155-e988422cf9ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHAlMjBoZXJvfGVufDF8fHx8MTc1Nzc0NDI1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Food delivery"
                  className="w-full h-full object-cover opacity-20"
                />
              </div>
              <div className="relative px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
                <div className="max-w-3xl">
                  <h1 className="text-4xl font-bold sm:text-6xl">
                    Delicious food delivered to your door
                  </h1>
                  <p className="mt-6 text-lg sm:text-xl">
                    Order from your favorite restaurants and get fresh, hot meals delivered in minutes.
                  </p>
                  <div className="mt-8">
                    <div className="flex max-w-md">
                      <Input
                        placeholder="Enter your address..."
                        className="flex-1 bg-white text-black"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Button className="ml-2 bg-white text-orange-600 hover:bg-gray-100">
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Restaurants Grid */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Popular Restaurants</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredRestaurants.map(restaurant => (
                  <Card 
                    key={restaurant.id} 
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => {
                      setSelectedRestaurant(restaurant)
                      setCurrentView('restaurant')
                    }}
                  >
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <ImageWithFallback
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{restaurant.name}</CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{restaurant.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{restaurant.cuisine}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{restaurant.deliveryTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span>${restaurant.deliveryFee}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}

        {currentView === 'restaurant' && selectedRestaurant && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <Button 
                variant="outline" 
                onClick={() => setCurrentView('home')}
              >
                ← Back
              </Button>
              <h1 className="text-3xl font-bold">{selectedRestaurant.name}</h1>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <ImageWithFallback
                    src={selectedRestaurant.image}
                    alt={selectedRestaurant.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold mb-2">{selectedRestaurant.name}</h2>
                  <p className="text-gray-600 mb-4">{selectedRestaurant.cuisine} Cuisine</p>
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{selectedRestaurant.rating} rating</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{selectedRestaurant.deliveryTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                      <span>${selectedRestaurant.deliveryFee} delivery</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4">Menu</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedRestaurant.menu.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-orange-600">${item.price}</span>
                        <Button 
                          size="sm"
                          className="bg-orange-600 hover:bg-orange-700"
                          onClick={() => addToCart(item, selectedRestaurant.id)}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentView === 'orders' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Your Orders</h1>
            
            {mockOrders.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <p className="text-gray-500">No orders yet. Start ordering from your favorite restaurants!</p>
                  <Button 
                    className="mt-4 bg-orange-600 hover:bg-orange-700"
                    onClick={() => setCurrentView('home')}
                  >
                    Browse Restaurants
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {mockOrders.map(order => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                          <p className="text-sm text-gray-500">{order.restaurant}</p>
                        </div>
                        <Badge 
                          variant={order.status === 'delivered' ? 'default' : 'secondary'}
                          className={order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}
                        >
                          {order.status === 'preparing' ? 'Preparing' : 
                           order.status === 'on-the-way' ? 'On the way' :
                           order.status === 'delivered' ? 'Delivered' : 'Cancelled'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-gray-600">Items:</p>
                          <p>{order.items.join(', ')}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <p><strong>Total: ${order.total}</strong></p>
                          <p className="text-sm text-gray-500">
                            {order.status === 'delivered' ? 'Delivered' : `Estimated: ${order.estimatedTime}`}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Checkout Modal */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h4>Order Summary</h4>
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm py-1">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between font-semibold pt-2 border-t">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <Input placeholder="Delivery Address" />
              <Input placeholder="Phone Number" />
              <Input placeholder="Special Instructions (Optional)" />
            </div>

            <div className="space-y-2">
              <h4>Payment Method</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="payment" defaultChecked />
                  <span className="text-sm">Credit Card (**** 1234)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="payment" />
                  <span className="text-sm">Cash on Delivery</span>
                </label>
              </div>
            </div>

            <Button 
              className="w-full bg-orange-600 hover:bg-orange-700"
              onClick={placeOrder}
            >
              Place Order - ${cartTotal.toFixed(2)}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Order Success */}
      <Dialog open={orderPlaced} onOpenChange={setOrderPlaced}>
        <DialogContent className="max-w-sm text-center">
          <div className="py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Order Placed!</h3>
            <p className="text-gray-500 text-sm">
              Your order has been confirmed and is being prepared.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
