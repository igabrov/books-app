import HomePage from '@/pages/HomePage';
import BooksPage from '@/pages/BooksPage';
import { Link, Route, Routes } from 'react-router-dom';
import { Separator } from './components/ui/separator';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@radix-ui/react-navigation-menu';
import { navigationMenuTriggerStyle } from './components/ui/navigation-menu';
// import BookDetailsPage from './pages/BookDetailsPage';

const navigationMenuItems = [
    { title: "Home", href: "/" },
    { title: "Books", href: "/books" },
    { title: "Book Details", href: "/book-details" },
];

const AppRouter = () => {
    return (
        <div className="App">
            <NavigationMenu>
                <NavigationMenuList className="flex flex-row gap-4">
                    {navigationMenuItems.map((item) => (
                        <NavigationMenuItem key={item.title}>
                            <NavigationMenuLink
                                className={navigationMenuTriggerStyle()}
                                asChild
                            >
                                <Link to={item.href}>{item.title}</Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
            </NavigationMenu>
            {/* <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Home</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <NavigationMenuLink>
                                <Link to="/">Home</Link>
                            </NavigationMenuLink>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Books</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <NavigationMenuLink>
                                <Link to="/books">Books</Link>
                            </NavigationMenuLink>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu> */}
            {/* <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/books">Books</Link></li>
                    <li><Link to="/book-details">Book Details</Link></li>
                </ul>
            </nav> */}
            <Separator />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/books" element={<BooksPage />} />
                {/* <Route path="/book-details" element={<BookDetailsPage />} /> */}
            </Routes>
        </div>
    );
};

export default AppRouter;