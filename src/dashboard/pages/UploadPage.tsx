import { useState } from 'react';

interface UploadResult {
  id: string;
  filename: string;
  size: number;
  status: 'success' | 'processing' | 'error';
  timestamp: string;
  records?: number;
}

const UploadPage = () => {
  const [uploadResults, setUploadResults] = useState<UploadResult[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach(file => {
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        uploadFile(file);
      }
    });
  };

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    
    const newUpload: UploadResult = {
      id: Math.random().toString(36).substr(2, 9),
      filename: file.name,
      size: file.size,
      status: 'processing',
      timestamp: new Date().toISOString(),
    };

    setUploadResults(prev => [newUpload, ...prev]);

    // Simulate upload processing
    setTimeout(() => {
      setUploadResults(prev => 
        prev.map(upload => 
          upload.id === newUpload.id 
            ? { ...upload, status: 'success', records: Math.floor(Math.random() * 1000) + 100 }
            : upload
        )
      );
      setIsUploading(false);
    }, 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">✓</div>;
      case 'processing':
        return <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center animate-spin">⟳</div>;
      case 'error':
        return <div className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center">✗</div>;
      default:
        return null;
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Upload Files</h1>
        <p className="text-gray-600 mt-1">Upload your CSV files for processing and analysis.</p>
      </div>

      {/* Upload Area */}
      <div 
        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors mb-8 ${
          dragActive 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-gray-300 bg-white'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          📁
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Drop your CSV files here
        </h3>
        <p className="text-gray-600 mb-4">
          or click to browse and select files
        </p>
        <label className="cursor-pointer">
          <span className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Choose Files
          </span>
          <input
            type="file"
            multiple
            accept=".csv"
            className="hidden"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
        </label>
        <p className="text-sm text-gray-500 mt-4">
          Supports: CSV files up to 10MB each
        </p>
      </div>

      {/* Upload Results */}
      {uploadResults.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Uploads</h2>
          <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
            {uploadResults.map((result) => (
              <div key={result.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(result.status)}
                    <div>
                      <p className="font-medium text-gray-900">{result.filename}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{formatFileSize(result.size)}</span>
                        {result.records && <span>{result.records} records</span>}
                        <span>{new Date(result.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm">
                    {result.status === 'success' && (
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        View Details
                      </button>
                    )}
                    {result.status === 'processing' && (
                      <span className="text-blue-600">Processing...</span>
                    )}
                    {result.status === 'error' && (
                      <button className="text-red-600 hover:text-red-700 font-medium">
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Guidelines</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start space-x-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>Ensure your CSV files have proper headers in the first row</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>Maximum file size is 10MB per file</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>Supported formats: CSV with UTF-8 encoding</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-blue-500 mt-0.5">•</span>
            <span>Processing time depends on file size and complexity</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;