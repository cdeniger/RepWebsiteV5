
import React from 'react';
import { DiagnosticModal } from '../components/DiagnosticModal';

const DiagnosticPage: React.FC = () => {
  return (
    <div className="pt-20">
      <DiagnosticModal isOpen={true} onClose={() => {}} />
    </div>
  );
};

export default DiagnosticPage;
