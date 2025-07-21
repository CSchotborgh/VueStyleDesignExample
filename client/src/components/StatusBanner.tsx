interface StatusBannerProps {
  deviceId: string;
  liveStatus: string;
}

export default function StatusBanner({ deviceId, liveStatus }: StatusBannerProps) {
  return (
    <div className="bg-navy-700 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-center space-x-4">
          <span className="text-lg font-semibold">{deviceId}</span>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-success font-medium">{liveStatus}</span>
          </div>
        </div>
      </div>
    </div>
  );
}