import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { CheckCircle, Wallet, Copy, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, amount } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Generate mock transaction hash
  const transactionHash = '0x' + Array(64).fill(0).map(() => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulate blockchain transaction
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      toast.success('Payment successful!', {
        description: 'Your transaction has been confirmed on the blockchain',
      });
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  if (!session || !amount) {
    return (
      <div className="p-6 text-center">
        <p>Session not found</p>
        <Button onClick={() => navigate('/ev-user/home')}>Go Home</Button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex items-center justify-center">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#0D1B2A] mb-2">
              Payment Successful!
            </h1>
            <p className="text-gray-600">
              Your transaction has been confirmed
            </p>
          </div>

          <Card className="p-6 mb-6">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-600 mb-2">Amount Paid</p>
              <p className="text-4xl font-bold text-[#00E676]">₹{amount.toFixed(2)}</p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Energy Consumed</span>
                <span className="font-medium text-[#0D1B2A]">{session.energyConsumed} kWh</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Charger</span>
                <span className="font-medium text-[#0D1B2A]">{session.chargerName}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Date</span>
                <span className="font-medium text-[#0D1B2A]">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-gray-50 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-4 h-4 text-[#00E676]" />
              <p className="text-xs font-semibold text-gray-600">Transaction Hash</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-mono text-gray-800 flex-1 truncate">
                {transactionHash}
              </p>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard(transactionHash)}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </Card>

          <div className="space-y-3">
            <Button 
              className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
              size="lg"
              onClick={() => navigate('/ev-user/history')}
            >
              View History
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button 
              variant="outline"
              className="w-full"
              size="lg"
              onClick={() => navigate('/ev-user/home')}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="bg-[#0D1B2A] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-10 h-10 text-[#00E676]" />
          </div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] mb-2">
            Complete Payment
          </h1>
          <p className="text-gray-600">
            Secure blockchain transaction
          </p>
        </div>

        <Card className="p-6 mb-6 bg-[#00E676] bg-opacity-10 border-[#00E676]">
          <div className="text-center">
            <p className="text-sm text-gray-700 mb-2">Total Amount</p>
            <p className="text-5xl font-bold text-[#00E676] mb-4">₹{amount.toFixed(2)}</p>
            
            <div className="bg-white rounded-lg p-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Energy</span>
                <span className="font-medium text-[#0D1B2A]">{session.energyConsumed} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rate</span>
                <span className="font-medium text-[#0D1B2A]">₹18 per kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Network Fee</span>
                <span className="font-medium text-[#0D1B2A]">₹0.00</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-[#0D1B2A] mb-3">Payment Method</h3>
          
          <div className="border-2 border-[#00E676] rounded-lg p-4 bg-[#00E676] bg-opacity-5">
            <div className="flex items-center gap-3">
              <Wallet className="w-6 h-6 text-[#00E676]" />
              <div className="flex-1">
                <p className="font-semibold text-[#0D1B2A]">Connected Wallet</p>
                <p className="text-xs text-gray-600 font-mono">
                  0x742d...f0bEb
                </p>
              </div>
              <CheckCircle className="w-5 h-5 text-[#00E676]" />
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-blue-50 border-blue-200 mb-6">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Secure Payment:</span> Your transaction will be processed 
            using blockchain smart contracts. This ensures transparency and security.
          </p>
        </Card>

        <Button 
          className="w-full bg-[#00E676] hover:bg-[#00D16A] text-[#0D1B2A]"
          size="lg"
          onClick={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#0D1B2A] mr-2" />
              Processing Transaction...
            </>
          ) : (
            <>
              <Wallet className="w-5 h-5 mr-2" />
              Pay ₹{amount.toFixed(2)}
            </>
          )}
        </Button>

        <p className="text-xs text-center text-gray-600 mt-4">
          By confirming, you agree to the payment terms and conditions
        </p>
      </div>
    </div>
  );
}