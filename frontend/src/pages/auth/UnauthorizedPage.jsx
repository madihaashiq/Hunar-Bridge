import { Link } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold text-navy-900">403 — Unauthorized</h1>
        <p className="text-sm text-slate-600">Your account role does not have permission to view this workspace.</p>
        <Link to="/"><Button variant="primary">Return Home</Button></Link>
      </Card>
    </div>
  );
}
