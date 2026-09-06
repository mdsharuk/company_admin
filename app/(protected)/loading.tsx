import { AppLoader } from "@/components/ui/AppLoader";

export default function ProtectedLoading() {
  return <AppLoader fullScreen label="Preparing your workspace..." />;
}
