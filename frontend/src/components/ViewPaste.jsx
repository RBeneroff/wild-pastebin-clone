import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Copy, Check, ArrowLeft } from 'lucide-react';
import { getPaste } from '../services/api';
import { square } from 'ldrs';
import '../css/pulsar.css';

square.register();

// helper function to format expiration
const getTime = (futureDate) => {
  const now = new Date();
  const future = new Date(futureDate);
  const diffMs = future - now;

  if (diffMs <= 0) return 'Expired';

  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    return `Expires in ${diffDays} ${diffDays === 1 ? 'day' : 'days'}`;
  } else if (diffHours > 0) {
    return `Expires in ${diffHours} ${diffHours === 1 ? 'hour' : 'hours'}`;
  } else if (diffMins > 0) {
    return `Expires in ${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'}`;
  } else {
    return 'Expires in less than a minute';
  }
};

export default function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPaste = async () => {
      try {
        const data = await getPaste(id);
        setPaste(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPaste();
  }, [id]);

  const copyHandler = async () => {
    try {
      await navigator.clipboard.writeText(paste.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <l-square size="50" stroke="5" strokeLength="0.25" bgOpacity="0.1" speed="4.1" color="#bfdbfe"></l-square>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-2xl mx-auto p-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-[#DC2626] text-center mb-4">Oops! {error}</p>
            <div className="flex justify-center">
              <Link to="/">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Create New Paste
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Paste</CardTitle>
            <div className="flex gap-2">
              <Button onClick={copyHandler} variant="outline" size="sm">
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </>
                )}
              </Button>
              <Link to="/">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  New Paste
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <pre className="bg-[#F8FAFC] p-4 border border-[#9badbe] overflow-x-auto">
            <code className="text-sm font-mono">{paste.content}</code>
          </pre>
          {paste.expires_at && (
            <p className="text-sm text-[#9badbe] mt-4">
              {getTime(paste.expires_at)}
            </p>
          )}
          <p className="text-sm text-[#9badbe] mt-2">
            Created at: {new Date(paste.created_at).toLocaleString()}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}