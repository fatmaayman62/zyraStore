"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "../ui/spinner";
import toast from "react-hot-toast";
import { CheckedToken } from "../ChechToken";

function ProceedCheckOut({ cartId }) {
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState(null);

  const cityInput = useRef();
  const detailsInput = useRef();
  const phoneInput = useRef();

  // جلب التوكن عند تحميل الكومبوننت
  useEffect(() => {
    async function fetchToken() {
      const token = await CheckedToken(); // function بتاعك اللي بتجيب التوكن
      setAccessToken(token);
    }
    fetchToken();
  }, []);

  function checkInputs() {
    if (!cityInput.current?.value) {
      toast.error("Please Enter Your City.");
    } else if (!detailsInput.current?.value) {
      toast.error("Please Enter Your Details.");
    } else if (!phoneInput.current?.value) {
      toast.error("Please Enter Your Phone.");
    } else {
      return {
        city: cityInput.current.value,
        details: detailsInput.current.value,
        phone: phoneInput.current.value,
      };
    }
    return null;
  }

  async function checkOut(e) {
    e.preventDefault(); // تمنع إعادة تحميل الصفحة
    const res = checkInputs();
    if (res) {
      try {
        setLoading(true);
        const response = await fetch(
          `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
          {
            method: "POST",
            body: JSON.stringify(res),
            headers: {
              token: accessToken?.token + "",
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();
        console.log(data);

        if (data?.status === "success") {
          window.location.href = data?.session?.url;
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="my-2 w-full cursor-pointer">Proceed to CheckOut</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add shipping address</DialogTitle>
            <DialogDescription>Please add shipping address</DialogDescription>
          </DialogHeader>
          <div>
            <div className="my-2">
              <Label className="mb-2" htmlFor="City-1">
                City
              </Label>
              <Input id="City-1" name="cityInput" ref={cityInput} />
            </div>

            <div className="my-2">
              <Label className="mb-2" htmlFor="Details-1">
                Details
              </Label>
              <Input id="Details-1" name="detailsInput" ref={detailsInput} />
            </div>

            <div className="my-2">
              <Label className="mb-2" htmlFor="Phone-1">
                Phone
              </Label>
              <Input id="Phone-1" name="phoneInput" ref={phoneInput} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" className="cursor-pointer" disabled={loading} onClick={checkOut}>
              {loading && <Spinner />}
              Visa
            </Button>
            <Button type="button" className="cursor-pointer">
              Cash
            </Button>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}

export default ProceedCheckOut;