import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../components/header/header';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, Header, FormsModule],
    templateUrl: './contact.html',
    styleUrl: './contact.css'
})
export class Contact {
    enquiries = [
        {
            title: 'Sales Enquiry',
            desc: 'Let us guide you through your confusion with our support team',
            email: 'info@telesoft.in'
        },
        {
            title: 'General Enquiry',
            desc: 'Let us guide you through your confusion with our support team',
            email: 'info@telesoft.in'
        },
        {
            title: 'Help Desk',
            desc: 'Let us guide you through your confusion with our support team',
            email: 'info@telesoft.in'
        }
    ];

    locations = [
        {
            region: 'India',
            offices: [
                {
                    city: 'Mumbai',
                    address: 'G1-G2, Prasad, Hanuman Cross Road 1, Vile-Parle (East), Mumbai - 400 057, Maharashtra, India.',
                    phone: '+91 77607 80509 / 72080 26737',
                    designation: '',
                    email: ''
                },
                {
                    city: 'Pune',
                    address: 'Rolling Hills, A-703, Phase – II, Baner Road, Opp. Smart Super Shop, Pune- 45',
                    email: 'pune.support@telesoft.in',
                    designation: '',
                    phone: ''
                },
                {
                    city: 'New Delhi',
                    address: '1221, 12th Floor, Hemkunt Chambers, 89, Nehru Place, New Delhi-110 019',
                    phone: '+91 77607 80509 / 72080 26737',
                    designation: '',
                    email: ''
                },
                {
                    city: 'Chennai',
                    address: 'No.30, Puliyur 2nd Main Road, Shri Hari Apartment, Ground Floor, Trustpuram, Kodambakkam, Chennai – 600 024',
                    email: 'pune.support@telesoft.in',
                    designation: '',
                    phone: ''
                },
                {
                    city: 'Bangalore',
                    address: 'NO. 317, ‘B’ Wing, 3rd Floor, Mittal Towers, M.G.Road, Bangalore – 560 001',
                    phone: '+91 77607 80509 / 72080 26737',
                    designation: '',
                    email: ''
                },
                {
                    city: 'Hyderabad',
                    address: 'HouseNo.6-3-119/2, Bs Maktha Begumpet, Telangana, Hyderabad-500 016',
                    email: 'pune.support@telesoft.in',
                    designation: '',
                    phone: ''
                },
                {
                    city: 'Kolkata',
                    address: 'Dasahdoron Kali Mandir, Near VIP Kaikhali Chiria More, P.O.: Rajarhat Gopalpur, Kolkata - 700136',
                    phone: '+91 77607 80509 / 72080 26737',
                    designation: '',
                    email: ''
                }
            ]
        },
        {
            region: 'Kenya',
            offices: [
                {
                    city: 'Mr. Deepak Shingre',
                    designation: 'Global Head',
                    phone: '+91 77607 80509',
                    email: 'deepak@telesoft.in',
                    address: ''
                },
                {
                    city: 'Mr. David Gathu',
                    designation: 'Support Expert',
                    phone: '+254-721 238186',
                    email: 'david@telesoft.in',
                    address: ''
                }
            ]
        },
        {
            region: 'Dubai',
            offices: [
                {
                    city: 'Abu Dhabi',
                    address: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ut commodo diam libero vitae erat.',
                    email: 'loremispsum@gmail.com',
                    designation: '',
                    phone: ''
                },
                {
                    city: 'Sharjah',
                    address: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ut commodo diam libero vitae erat.',
                    email: 'loremispsum@gmail.com',
                    designation: '',
                    phone: ''
                }
            ]
        }
    ];

    contactForm = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        product: 'Product 1',
        message: ''
    };

    onSubmit() {
        console.log('Form submitted:', this.contactForm);
        alert('Thank you for contacting us! We will get back to you soon.');
    }
}
