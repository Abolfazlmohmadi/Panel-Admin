import { toast } from "sonner";
import { LoaderCircle, AlertTriangle } from "lucide-react";

function DevToast() {
  const toastId = toast.custom(
    () => (
      <div
        dir="rtl"
        className="w-[350px] rounded-2xl border border-[#713CF5]/40
        bg-[#19192B] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 p-4">
          <div
            className="flex h-12 w-12 items-center justify-center
            rounded-xl bg-[#713CF5]/15 text-[#A78BFA]"
          >
            <LoaderCircle size={25} className="animate-spin" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">در حال بررسی...</h3>
            <p className="mt-1 text-xs text-gray-400">لطفاً کمی صبر کنید</p>
          </div>
        </div>
      </div>
    ),
    {
      duration: Infinity,
      dismissible: false,
    },
  );

  setTimeout(() => {
    toast.custom(
      () => (
        <div
          dir="rtl"
          className="w-[350px] rounded-2xl border border-orange-500/30
          bg-[#19192B] shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-3 p-4">
            <div
              className="flex h-12 w-12 items-center justify-center
              rounded-xl bg-orange-500/10 text-orange-400"
            >
              <AlertTriangle size={25} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">در حال توسعه!</h3>
              <p className="mt-1 text-xs text-gray-400">
                این قابلیت هنوز آماده نشده است
              </p>
            </div>
          </div>
        </div>
      ),
      {
        id: toastId,
        duration: 3000,
        dismissible: false,
      },
    );
  }, 3000);
}

export default DevToast;
