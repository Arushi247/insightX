# Scholarly Insight

A modern web application for discovering, browsing, and staying updated with scholarly articles across various scientific disciplines using the arXiv API.

## Features

### 🔍 Search & Browse
- **Advanced Search**: Search articles by keywords, authors, or categories
- **Category Filtering**: Browse articles by scientific discipline
- **Smart Sorting**: Sort by relevance, submission date, or last updated date
- **Real-time Results**: Fast search with arXiv API integration

### 📚 Article Management
- **Detailed Article Pages**: View abstracts, authors, and metadata
- **PDF Access**: Direct links to full papers
- **Related Articles**: Discover similar papers automatically
- **Save Favorites**: Create personal libraries of interesting articles

### 👤 User Accounts
- **Firebase Authentication**: Secure sign-in with email or Google
- **Personal Profiles**: Manage your account and preferences
- **Reading History**: Track articles you've viewed
- **Custom Notifications**: Get alerts for new papers in your areas of interest

### 💬 Community Features
- **Discussion Forum**: Engage with fellow researchers
- **Article Discussions**: Comment on specific papers
- **Knowledge Sharing**: Share insights and ask questions

### 🔔 Smart Notifications
- **Email Alerts**: Get notified about new publications
- **Category Subscriptions**: Follow specific research areas
- **Weekly Digests**: Regular summaries of trending articles

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **API**: arXiv API
- **State Management**: React Query
- **UI Components**: Lucide React icons
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project (for authentication and database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd scholarly-insight
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your Firebase configuration and email settings in `.env.local`:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # Email Configuration (for notifications)
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Set up Firebase**
   - Create a new Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Copy your Firebase config to `.env.local`

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
scholarly-insight/
├── app/                    # Next.js 14 app directory
│   ├── article/[id]/      # Dynamic article pages
│   ├── browse/            # Category browsing
│   ├── forum/             # Discussion forum
│   ├── profile/           # User profile
│   ├── search/            # Search functionality
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── article/           # Article-related components
│   ├── home/              # Home page components
│   ├── layout/            # Layout components (navbar, footer)
│   ├── providers/         # Context providers
│   └── search/            # Search components
├── lib/                   # Utility libraries
│   ├── arxiv.ts           # arXiv API integration
│   └── firebase.ts        # Firebase configuration
└── public/                # Static assets
```

## API Integration

### arXiv API
The application integrates with the arXiv API to fetch scholarly articles. The API provides:
- Article metadata (title, authors, abstract, categories)
- PDF and abstract links
- Search and filtering capabilities
- Category-based browsing

### Firebase Services
- **Authentication**: User sign-in/sign-up with email or Google
- **Firestore**: Store user preferences, favorites, and reading history
- **Storage**: Handle file uploads for profile pictures (future feature)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

### Phase 1 (Current)
- ✅ Basic search and browse functionality
- ✅ User authentication
- ✅ Article detail pages
- ✅ Discussion forum structure

### Phase 2 (Next)
- [ ] User favorites and reading history
- [ ] Email notification system
- [ ] Advanced search filters
- [ ] Mobile app (React Native)

### Phase 3 (Future)
- [ ] AI-powered article recommendations
- [ ] Citation tracking and analysis
- [ ] Research collaboration tools
- [ ] Integration with other academic databases

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@scholarlyinsight.com or join our [Discord community](https://discord.gg/scholarlyinsight).

## Acknowledgments

- [arXiv](https://arxiv.org/) for providing the scholarly article database
- [Firebase](https://firebase.google.com/) for authentication and database services
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
