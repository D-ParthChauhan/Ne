# Donation DApp - Transparent Charitable Giving Platform

A blockchain-powered donation platform with oracle verification for transparent and secure charitable giving.

## Features

### Donor Dashboard
- Browse and search NGOs and causes
- Make donations to specific causes
- Track donation history and impact
- View progress of supported causes
- See other donors' contributions

### NGO Dashboard
- Create and manage causes
- Track donations received per cause
- Request fund withdrawals
- View withdrawal status (pending/verified/rejected)
- Analytics dashboard with performance metrics

### Oracle Dashboard
- Review pending withdrawal requests
- Approve or reject withdrawals with reasons
- View verification history
- Comprehensive analytics and metrics
- 7-day verification timeline

### Admin Dashboard
- Platform-wide analytics
- Donation trends and statistics
- NGO distribution by cause type
- Withdrawal status breakdown
- System health monitoring

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Web3**: MetaMask wallet integration
- **Charts**: Recharts for data visualization
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- MetaMask or compatible Web3 wallet
- Git

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd donation-dapp
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### First Time Setup

1. **Connect Wallet**: Click "Connect Wallet" on the login page
2. **Select Role**: Choose your role (Donor, NGO, or Oracle)
3. **Access Dashboard**: You'll be redirected to your role-specific dashboard

### As a Donor

1. Browse available NGOs and causes
2. Click on an NGO to see detailed causes
3. Click "Donate to This Cause" to make a donation
4. Enter donation amount and confirm
5. Track your donations in the donation history

### As an NGO

1. **Causes Tab**: Create new causes with target amounts
2. **Withdrawals Tab**: Request fund withdrawals with reasons
3. **Analytics Tab**: View performance metrics and donation trends

### As an Oracle

1. **Verification Queue**: Review pending withdrawal requests
2. **History Tab**: View all verified and rejected requests
3. **Analytics Tab**: Monitor verification metrics and trends

## Smart Contract Integration

### TODO: Add Your Contract Functions

The app includes placeholder comments for smart contract integration. Replace these with your actual contract calls:

#### Donor Functions
- `donate(ngoId, causeId, amount)` - Make a donation
- `getDonations(donorAddress)` - Get donor's donation history
- `getCauses()` - Get all available causes

#### NGO Functions
- `requestWithdrawal(amount, reason)` - Request fund withdrawal
- `addCause(name, description, targetAmount)` - Create new cause
- `getCauseDetails(causeId)` - Get cause information

#### Oracle Functions
- `verifyWithdrawal(requestId)` - Approve withdrawal request
- `rejectWithdrawal(requestId, reason)` - Reject withdrawal request
- `getPendingRequests()` - Get pending verification requests

#### Platform Functions
- `getNGOs()` - Get all registered NGOs
- `getTotalDonations()` - Get platform statistics
- `getWithdrawalStatus(requestId)` - Check withdrawal status

## File Structure

\`\`\`
app/
├── page.tsx                 # Login page
├── layout.tsx              # Root layout with Web3 provider
├── globals.css             # Global styles and design tokens
├── donor/
│   └── dashboard/
│       └── page.tsx        # Donor dashboard
├── ngo/
│   └── dashboard/
│       └── page.tsx        # NGO dashboard
├── oracle/
│   └── dashboard/
│       └── page.tsx        # Oracle dashboard
└── admin/
    └── dashboard/
        └── page.tsx        # Admin dashboard

components/
├── login-page.tsx          # Role selection and wallet connection
├── donor/
│   ├── ngo-discovery.tsx   # NGO and cause browsing
│   ├── donation-modal.tsx  # Donation form
│   └── donation-history.tsx # Donation tracking
├── ngo/
│   ├── cause-manager.tsx   # Create and manage causes
│   ├── withdrawal-requests.tsx # Withdrawal management
│   └── donation-analytics.tsx  # NGO analytics
├── oracle/
│   ├── verification-queue.tsx  # Pending requests
│   ├── verification-history.tsx # Verification history
│   └── oracle-analytics.tsx    # Oracle metrics
├── admin/
│   ├── platform-analytics.tsx  # Platform statistics
│   └── system-health.tsx       # System monitoring
└── shared/
    └── navigation.tsx      # Header navigation

lib/
├── types.ts                # TypeScript interfaces
├── web3-context.tsx        # Web3 context provider
└── contract-hooks.ts       # Smart contract interaction hooks (TODO)
\`\`\`

## Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Smart Contract Addresses (TODO: Add your contract addresses)
NEXT_PUBLIC_DONATION_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_ORACLE_CONTRACT_ADDRESS=0x...

# Network Configuration
NEXT_PUBLIC_NETWORK_ID=1  # Mainnet, change for testnet
NEXT_PUBLIC_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/...

# Optional: Wallet Connect Project ID
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=...
\`\`\`

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

\`\`\`bash
vercel deploy
\`\`\`

### Deploy to Other Platforms

The app can be deployed to any platform that supports Next.js:

\`\`\`bash
npm run build
npm start
\`\`\`

## Testing

### Mock Data

The app includes mock data for testing without a smart contract:

- **Donors**: Can make donations and track history
- **NGOs**: Can create causes and request withdrawals
- **Oracles**: Can verify or reject withdrawal requests

### Testing Checklist

- [ ] Wallet connection works
- [ ] Role selection redirects correctly
- [ ] Donor can browse NGOs and make donations
- [ ] NGO can create causes and request withdrawals
- [ ] Oracle can verify/reject requests
- [ ] Analytics display correctly
- [ ] Responsive design works on mobile

## Smart Contract Integration Guide

### Step 1: Add Contract ABI

Create `lib/contract-abi.ts`:

\`\`\`typescript
export const DONATION_CONTRACT_ABI = [
  // Add your contract ABI here
];

export const ORACLE_CONTRACT_ABI = [
  // Add your oracle contract ABI here
];
\`\`\`

### Step 2: Implement Contract Hooks

Update `lib/contract-hooks.ts` with your contract functions using wagmi or ethers.js

### Step 3: Replace Mock Data

Replace mock data in components with actual contract calls

### Step 4: Add Event Listeners

Listen for contract events and update UI accordingly

## Troubleshooting

### Wallet Connection Issues

- Ensure MetaMask is installed and unlocked
- Check that you're on the correct network
- Try refreshing the page

### Donation Not Working

- Verify contract address is correct
- Check wallet has sufficient ETH for gas
- Ensure contract is deployed on current network

### Dashboard Not Loading

- Check browser console for errors
- Verify Web3 provider is initialized
- Clear browser cache and reload

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review smart contract integration guide

## Roadmap

- [ ] Smart contract integration
- [ ] Multi-chain support
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Email notifications
- [ ] Milestone tracking
- [ ] Donor rewards system
- [ ] DAO governance

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Web3 integration with MetaMask
