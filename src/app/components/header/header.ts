import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
    title: string;
    isOpen?: boolean;
    children?: string[];
    link?: string;
}

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class Header {
    @Output() toggleMenu = new EventEmitter<void>();
    isMenuOpen = false;

    menuItems: MenuItem[] = [
        { title: 'About Me', link: '/' },
        {
            title: 'Products',
            isOpen: true,
            children: ['Product 1', 'Product 2', 'Product 3', 'Product 4']
        },
        { title: 'Segments' },
        { title: 'Solutions' },
        { title: 'Blogs' },
        { title: 'Contact Us', link: '/contact' },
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
