import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MenuItem {
    title: string;
    isOpen?: boolean;
    children?: string[];
}

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class Header {
    @Output() toggleMenu = new EventEmitter<void>();
    isMenuOpen = false;

    menuItems: MenuItem[] = [
        { title: 'About Me' },
        {
            title: 'Products',
            isOpen: true,
            children: ['Product 1', 'Product 2', 'Product 3', 'Product 4']
        },
        { title: 'Segments' },
        { title: 'Solutions' },
        { title: 'Blogs' },
        { title: 'Contact Us' },
        { title: 'Communication' }
    ];

    onToggle() {
        this.isMenuOpen = !this.isMenuOpen;
        this.toggleMenu.emit();
    }

    closeMenu() {
        this.isMenuOpen = false;
    }

    toggleSubMenu(item: MenuItem) {
        if (item.children) {
            item.isOpen = !item.isOpen;
        }
    }
}
