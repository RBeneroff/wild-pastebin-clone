import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Copy, Check } from 'lucide-react';
import { createPaste } from '../services/api';

export default function CreatePaste() {
  const [content, setContent] = useState('');
  const [expiresIn, setExpiresIn] = useState('');
  const [pasteUrl, setPasteUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const hours = expiresIn ? parseInt(expiresIn) : null;
      const result = await createPaste(content, hours);
      setPasteUrl(`${window.location.origin}${result.url}`);
      setContent('');
      setExpiresIn('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyHandler = async () => {
    try {
      await navigator.clipboard.writeText(pasteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Create New</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your secrets here..."
                className="min-h-[300px] font-mono"
                required
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 sm:items-center">
              <label htmlFor="expires" className="text-sm font-medium text-[#1E293B]">
                Add expiration (optional):
              </label>
              <input
                id="expires"
                type="number"
                min="1"
                value={expiresIn}
                onChange={(e) => setExpiresIn(e.target.value)}
                placeholder="in hours"
                className="flex h-10 w-full sm:w-32 border border-[#9badbe] bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bfdbfe]"
              />
            </div>

            {error && (
              <div className="text-[#DC2626] text-sm">Oops! {error}</div>
            )}

            <Button
              type="submit"
              disabled={loading || !content.trim()}
              className="w-[200px] px-8 py-5 text-base font-medium border-2 border-[#1E293B] text-[#1E293B] bg-transparent rounded-none hover:bg-[#1E293B] hover:text-[#bfdbfe] transition-colors duration-200"
            >
              {loading ? 'Creating...' : 'Create Paste'}
            </Button>
          </form>

          {pasteUrl && (
            <div className="mt-6 p-4 bg-[#F0FDF4] border border-[#9badbe]">
              <p className="text-sm font-medium mb-2">Here You Go:</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={pasteUrl}
                  readOnly
                  className="flex-1 px-4 py-2 text-sm border border-[#9badbe]"
                />
                <Button onClick={copyHandler} variant="outline" size="sm" className="w-full sm:w-auto">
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
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}