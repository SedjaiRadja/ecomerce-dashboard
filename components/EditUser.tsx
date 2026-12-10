"use client";
import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
const EditUser = () => {
  return (
  <SheetContent>
    <SheetHeader>
      <SheetTitle className="mb-4">Edit User</SheetTitle>
      <SheetDescription>
        User profile editing is not available yet.
      </SheetDescription>
    </SheetHeader>
  </SheetContent>
  )
}
export default EditUser;