import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  coreCompetencies = [
    {
      title: 'Cloud Hosted Platform',
      isOpen: true,
      content: 'Access powerful software tools from anywhere with our cloud- hosted platforms. Fast, scalable, and cost-effective, our cloud solutions are perfect for modern businesses seeking agility, low maintenance, and 24/7 availability.'
    },
    {
      title: 'Ai Enabled Innovations',
      isOpen: false,
      content: 'Next-gen AI tools for automation, predictive analytics, and enhanced customer experiences.'
    },
    {
      title: 'On Premises Solutions',
      isOpen: false,
      content: 'Robust on-site interaction management systems for complete control and security.'
    },
    {
      title: 'Migration Services',
      isOpen: false,
      content: 'Seamless transition services to modernize your legacy systems with minimal downtime.'
    }
  ];

  products = [
    { name: 'CCView', desc: 'Call Management Platform', icon: 'view-grid' },
    { name: 'PAudium', desc: 'Intelligent Recording', icon: 'microphone' },
    { name: 'PMS-I', desc: 'Hotel Automation', icon: 'office-building' },
    { name: 'CMS', desc: 'Complaint Tracking', icon: 'clipboard-list' },
    { name: 'Operator Console', desc: 'Live Call Control', icon: 'phone' },
    { name: 'FMS', desc: 'Facility Management', icon: 'building' },
    { name: 'Social Media', desc: 'Unified Messaging', icon: 'chat' },
    { name: 'AI', desc: 'Smart Automation', icon: 'chip' },
    { name: 'Call Guard', desc: 'Call Compliance', icon: 'shield-check' },
    { name: 'LMS', desc: 'Lead Tracking', icon: 'trending-up' },
    { name: 'TCCS', desc: 'Train Communication', icon: 'train' },
    { name: 'PCoreView', desc: 'CDR Analytics', icon: 'chart-bar' },
    { name: 'Emergency Broadcast System', desc: 'Instant Alerts', icon: 'bell' }
  ];

  innovationPartners = [
    { name: 'Avaya', bg: 'bg-red-50', logoColor: 'text-red-500' },
    { name: 'Cisco', bg: 'bg-cyan-50', logoColor: 'text-cyan-500' },
    { name: 'Alcatel Telecom', bg: 'bg-orange-50', logoColor: 'text-orange-500' },
    { name: 'Mitel', bg: 'bg-blue-50', logoColor: 'text-blue-500' }
  ];

  onToggle() {
    console.log('Toggle menu clicked');
  }

  verticals = [
    { title: 'Government Agencies', isOpen: false, content: 'Secure and reliable communication systems for public sector operations.' },
    { title: 'Airports', isOpen: false, content: 'Critical infrastructure communications for air traffic and ground control.' },
    { title: 'Hostels-n-Hospitals', isOpen: false, content: 'Hospitality and healthcare management solutions for better guest/patient experience.' },
    { title: 'Fintech', isOpen: false, content: 'High-speed, secure data transaction and communication layers for financial services.' },
    { title: 'Service Industries', isOpen: false, content: 'Optimized customer engagement tools for various service-oriented businesses.' },
    { title: 'Metros/Railways', isOpen: false, content: 'Mass transit communication backbones for safety and scheduling.' },
    { title: 'Emergency Response Services', isOpen: false, content: 'Rapid deployment communication systems for crisis management.' }
  ];

  winningFormula = [
    { title: 'Focus On emerging Technologies', desc: 'We continuously explore and adopt the latest technology platforms to stay ahead of the curve and deliver cutting-edge solutions.' },
    { title: 'Commitment to Quality', desc: 'We prioritize robust, thoroughly tested solutions ready for production environments, ensuring minimal downtime and maximum reliability.' },
    { title: 'Technically Proficient Team', desc: 'Our team is composed of highly skilled and technically competent professionals with deep expertise across domains.' },
    { title: 'Proven Track Record', desc: 'We serve a broad base of satisfied clients across various industries, demonstrating our ability to deliver high-quality, reliable solutions.' },
    { title: 'Backed By Telesoft\'s Legacy', desc: 'With over three decades of experience through our parent company, TeleSoft, we bring a strong foundation of industry knowledge and stability.' },
    { title: 'Innovative Product Features', desc: 'Many of our products include niche features that are unique and often ahead of their time, offering added value to our clients.' },
    { title: 'Diverse Development Capabilities', desc: 'Our multiple development teams specialize in a wide range of technologies, particularly in Telecommunications and Artificial Intelligence.' },
    { title: 'Customizable Solutions', desc: 'Our products are designed to be customization-friendly, reducing client dependency and ensuring flexibility for specific business needs.' }
  ];

  recentHighlights = [
    {
      title: 'GITEX',
      desc: "GITEX Global is one of the world's biggest tech events, bringing together leaders.",
      image: 'GITEX' // Placeholder indicator
    },
    {
      title: 'GITEX',
      desc: "GITEX Global is one of the world's biggest tech events, bringing together leaders.",
      image: 'GITEX'
    },
    {
      title: 'GITEX',
      desc: "GITEX Global is one of the world's biggest tech events, bringing together leaders.",
      image: 'GITEX'
    },
    {
      title: 'GITEX',
      desc: "GITEX Global is one of the world's biggest tech events, bringing together leaders.",
      image: 'GITEX'
    },
    {
      title: 'GITEX',
      desc: "GITEX Global is one of the world's biggest tech events, bringing together leaders.",
      image: 'GITEX'
    }
  ];

  certifications = [
    {
      title: 'Microsoft Certified',
      subtitle: 'Specialty',
      desc: 'Azure for SAP Workloads',
      icon: 'microsoft'
    },
    {
      title: 'ISO 27001',
      subtitle: 'Security',
      desc: 'Information Security Management System Standard Certified.',
      icon: 'shield'
    },
    {
      title: 'CMMI Level 5',
      subtitle: 'Process',
      desc: 'Capability Maturity Model Integration for Development.',
      icon: 'badge'
    }
  ];

  toggleAccordion(index: number) {
    this.coreCompetencies.forEach((item, i) => {
      if (i !== index) item.isOpen = false;
    });
    this.coreCompetencies[index].isOpen = !this.coreCompetencies[index].isOpen;
  }

  toggleVerticals(index: number) {
    this.verticals.forEach((item, i) => {
      if (i !== index) item.isOpen = false;
    });
    this.verticals[index].isOpen = !this.verticals[index].isOpen;
  }
}
