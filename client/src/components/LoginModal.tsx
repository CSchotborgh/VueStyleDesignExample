import { useState } from "react";
import { X, Lock, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "./ThemeProvider";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const { theme } = useTheme();
  const [showIAMRole, setShowIAMRole] = useState(false);
  const [showHiAdmin, setShowHiAdmin] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
    accountId: "",
    roleArn: ""
  });
  const [forgotPasswordData, setForgotPasswordData] = useState({
    username: "",
    macAddress: ""
  });

  const apiKey = "f4h6sd3t-jsy63ind-hsgdt7rs-jdhf76st";

  const handleLogin = () => {
    // Handle login logic here
    console.log("Login attempt:", formData);
    if (onLoginSuccess) {
      onLoginSuccess();
    }
    onClose();
  };

  const handleCreateIAMRole = () => {
    setShowIAMRole(true);
    setShowHiAdmin(false);
  };

  const handleCreateUserID = () => {
    setShowHiAdmin(true);
    setShowIAMRole(false);
  };

  const handleBackToLogin = () => {
    setShowIAMRole(false);
    setShowHiAdmin(false);
    setShowForgotPassword(false);
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    setShowIAMRole(false);
    setShowHiAdmin(false);
  };

  const handleVerifyMAC = () => {
    // Handle MAC verification logic here
    console.log("Verify MAC:", forgotPasswordData);
    alert("Password reset instructions would be sent to the registered contact for this account.");
    handleBackToLogin();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.65)'
      }}
    >
      <div className="bg-navy-800 rounded-lg border border-navy-600 p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">
              Hi admin EdgeRack™ Access - Sign In
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!showIAMRole && !showHiAdmin && !showForgotPassword ? (
          /* Login Form */
          <div className="space-y-4">
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300">
                Your user name
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="user name or name@company.com"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="bg-navy-700 border-navy-600 text-white placeholder-gray-400"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">
                Your user ID
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-navy-700 border-navy-600 text-white placeholder-gray-400"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => setFormData({ ...formData, rememberMe: checked as boolean })}
                className="border-navy-600"
              />
              <Label htmlFor="remember" className="text-gray-300 text-sm">
                Remember me
              </Label>
            </div>

            {/* Lost User ID Link */}
            <div className="text-right">
              <button 
                onClick={handleForgotPassword}
                className="text-blue-400 hover:text-blue-300 text-sm underline"
              >
                Lost User ID?
              </button>
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Login to control dashboard
            </Button>

            {/* Registration Links */}
            <div className="text-center text-sm text-gray-400">
              Not registered?{" "}
              <button 
                onClick={handleCreateUserID}
                className="text-blue-400 hover:text-blue-300 underline"
              >
                Create user ID
              </button>{" "}
              OR{" "}
              <button
                onClick={handleCreateIAMRole}
                className="text-blue-400 hover:text-blue-300 underline"
              >
                Create IAM Enconnex Role
              </button>
            </div>
          </div>
        ) : showForgotPassword ? (
          /* Forgot Password Form */
          <div className="space-y-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-2">
                Forgot Password
              </h3>
              <p className="text-sm text-gray-300">
                To reset password for a user, input the username and either of the MAC addresses for the ethernet interfaces.
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Example: if your MAC address is 01:63:42:AD:45:00, type in "016342ad4500"
              </p>
            </div>

            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="forgotUsername" className="text-gray-300">
                Username
              </Label>
              <Input
                id="forgotUsername"
                type="text"
                placeholder="Username"
                value={forgotPasswordData.username}
                onChange={(e) => setForgotPasswordData({ ...forgotPasswordData, username: e.target.value })}
                className="bg-navy-700 border-navy-600 text-white placeholder-gray-400"
              />
            </div>

            {/* MAC Address Field */}
            <div className="space-y-2">
              <Label htmlFor="macAddress" className="text-gray-300">
                MAC Address (ETH1 or ETH2)
              </Label>
              <Input
                id="macAddress"
                type="text"
                placeholder="00aabbccddee"
                value={forgotPasswordData.macAddress}
                onChange={(e) => setForgotPasswordData({ ...forgotPasswordData, macAddress: e.target.value.toLowerCase().replace(/[^a-f0-9]/g, '') })}
                className="bg-navy-700 border-navy-600 text-white placeholder-gray-400 font-mono"
                maxLength={12}
              />
            </div>

            {/* Verify MAC Button */}
            <Button
              onClick={handleVerifyMAC}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Verify MAC
            </Button>

            {/* Back to Login Button */}
            <Button
              onClick={handleBackToLogin}
              variant="outline"
              className="w-full border-navy-600 text-gray-300 hover:bg-navy-700"
            >
              Back to Sign In
            </Button>
          </div>
        ) : showHiAdmin ? (
          /* Hi Admin User Setup Page */
          <div className="space-y-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-2">
                Hi Admin - User Credential Setup
              </h3>
              <p className="text-sm text-gray-300 mb-4">
                Welcome Admin! Here are the credentials you need to set up for normal sign-in to the control dashboard.
              </p>
            </div>

            {/* Default Admin Credentials */}
            <div className="bg-navy-700 rounded-lg p-4 space-y-3">
              <div>
                <Label className="text-gray-300 text-sm">Default Admin Username</Label>
                <div className="mt-1 p-2 bg-navy-600 rounded border text-white font-mono text-sm">
                  admin@edgerack.local
                </div>
              </div>
              
              <div>
                <Label className="text-gray-300 text-sm">Default Admin User ID</Label>
                <div className="mt-1 p-2 bg-navy-600 rounded border text-white font-mono text-sm">
                  EdgeRack2025Admin!
                </div>
              </div>
              
              <div>
                <Label className="text-gray-300 text-sm">System Access Level</Label>
                <div className="mt-1 p-2 bg-navy-600 rounded border text-white font-mono text-sm">
                  Full Administrative Access
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-900/30 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">Setup Instructions:</h4>
              <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                <li>Use the above credentials for initial sign-in</li>
                <li>Change the default password after first login</li>
                <li>Configure additional user accounts in System Settings</li>
                <li>Enable two-factor authentication for enhanced security</li>
              </ul>
            </div>

            {/* Back to Login Button */}
            <Button
              onClick={handleBackToLogin}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white"
            >
              Back to Sign In
            </Button>
          </div>
        ) : (
          /* IAM Role Creation Form */
          <div className="space-y-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-2">
                Create IAM Enconnex Role
              </h3>
              <p className="text-sm text-gray-300">
                To give Enconnex read access, please create an IAM Role following trust relationship and inline policy.
              </p>
            </div>

            {/* Enconnex Account ID */}
            <div className="space-y-2">
              <Label htmlFor="accountId" className="text-gray-300">
                Enconnex account ID:
              </Label>
              <Select
                value={formData.accountId}
                onValueChange={(value) => setFormData({ ...formData, accountId: value })}
              >
                <SelectTrigger className="bg-navy-700 border-navy-600 text-white">
                  <SelectValue placeholder="Select to create account ID#" />
                </SelectTrigger>
                <SelectContent className="bg-navy-700 border-navy-600">
                  <SelectItem value="123456789012">123456789012</SelectItem>
                  <SelectItem value="123456789013">123456789013</SelectItem>
                  <SelectItem value="123456789014">123456789014</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* API Key */}
            <div className="space-y-2">
              <Label htmlFor="apiKey" className="text-gray-300">
                API key:
              </Label>
              <Input
                id="apiKey"
                type="text"
                value={apiKey}
                readOnly
                className="bg-navy-700 border-navy-600 text-white font-mono"
              />
            </div>

            {/* Role ARN */}
            <div className="space-y-2">
              <Label htmlFor="roleArn" className="text-gray-300">
                Role ARN:
              </Label>
              <Input
                id="roleArn"
                type="text"
                placeholder="arn:aws:iam::account:role/role-name"
                value={formData.roleArn}
                onChange={(e) => setFormData({ ...formData, roleArn: e.target.value })}
                className="bg-navy-700 border-navy-600 text-white placeholder-gray-400"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowIAMRole(false)}
                className="flex-1 border-navy-600 text-gray-300 hover:bg-navy-700"
              >
                Back to Login
              </Button>
              <Button
                onClick={handleLogin}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Create Role
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}