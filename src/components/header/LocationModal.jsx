import * as Dialog from "@radix-ui/react-dialog";
import { MapPin, X } from "lucide-react";

function LocationModal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex items-center gap-2  border border-transparent px-3 py-1 text-left text-white hover:border-white"
        >
          <MapPin size={18} />

          <span>
            <span className="block text-[9px] text-slate-300">
              Deliver to
            </span>

            <span className="block text-[10px] font-semibold">
              Select location
            </span>
          </span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/60" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-100 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg bg-white shadow-xl">
          <div className="flex items-center justify-between border-b bg-slate-100 px-5 py-4">
            <Dialog.Title className="text-lg font-semibold text-slate-900">
              Choose your location
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close location popup"
                className="rounded-md p-1 text-slate-600 hover:bg-slate-200"
              >
                <X size={22} />
              </button>
            </Dialog.Close>
          </div>

          <div className="p-5">
            <Dialog.Description className="text-sm text-slate-600">
              Enter your PIN code to check product availability and delivery
              options.
            </Dialog.Description>

            <form className="mt-5">
              <label
                htmlFor="postal-code"
                className="text-sm font-medium text-slate-800"
              >
                PIN code
              </label>

              <div className="mt-2 flex gap-3">
                <input
                  id="postal-code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter PIN code"
                  className="min-w-0 flex-1 rounded-md border px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                />

                <button
                  type="submit"
                  className="rounded-md bg-orange-500 px-5 py-2 font-medium hover:bg-orange-400"
                >
                  Apply
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default LocationModal;