import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { MdOutlineAccountCircle } from "react-icons/md";
import { z } from "zod";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFetch } from "@/hooks/userFetch";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IoCameraReverseOutline } from "react-icons/io5";
import Dropzone from "react-dropzone";
import { showTost } from "@/helpers/TostShow";
import { setUser } from "@/features/user/user.slice";


const Profile = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch()
  const [filePreview, setPreview] = useState();
  const [file, setFile] = useState();

  const {
    data: userData,
    loading,
    email,
  } = useFetch(
    `${import.meta.env.VITE_BACKEND}/user/get-user/${user.user._id}`,
    {
      method: "get",
      credentials: "include",
    }
  );

  const formSchema = z.object({
    name: z.string().min(3, "name must be at least 3 character."),
    email: z.string().email("Please enter a valid email address"),
    bio: z.string().min(3, "Bio must be at least 3 character."),
   
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
      password: "",
    },
  });

  useEffect(() => {
    if (userData && userData.success) {
      form.reset({
        name: userData.user.name,
        email: userData.user.email,
        bio: userData.user.bio,
      });
    }
  }, [userData]);

  async function onSubmit(values) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("data", JSON.stringify(values));

      
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND}/user/update-user/${userData.user._id}`,
        {
          method: "put",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json();
      
      if (!response.ok) {
        showTost('error' , data.message)
      }

      dispatch(setUser(data.user));
      showTost('success' , data.message)
      
    } catch (error) {
      showTost("error", error.message);
    }
  }

  const handleFileSelection = (files) => {
    const file = files[0];
    const preview = URL.createObjectURL(file);
    setFile(file);
    setPreview(preview);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <div className=" h-auto  mx-auto max-w-screen-md  border rounded-lg py-5 px-10">
        <div className="flex  justify-center  ">
          <Dropzone
            onDrop={(acceptedFiles) => handleFileSelection(acceptedFiles)}
          >
            {({ getRootProps, getInputProps }) => (
              <div {...getRootProps()}>
                <input {...getInputProps()} />
                <Avatar className=" w-24 h-24 mb-2 relative  border border-purple-600 ">
                  <AvatarImage
                    src={filePreview ? filePreview : userData?.user?.avatar}
                  />
                  <div className=" absolute     w-full h-full bg-black opacity-20  flex justify-center "></div>
                  <div className=" absolute  text-white top-8 left-8 ">
                    <IoCameraReverseOutline className=" w-7 h-7   " />
                  </div>
                </Avatar>
              </div>
            )}
          </Dropzone>
        </div>

        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Name"
                        {...field}
                        className="py-5 px-4 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-rose-600" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="your.email@example.com"
                        {...field}
                        className="py-5 px-4 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-rose-600" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Bio
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className="py-5 px-4 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-rose-600" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <div className="flex justify-between items-center">
                      <FormLabel className="text-sm font-medium text-gray-700">
                        Password
                      </FormLabel>
                    </div>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...field}
                        className="py-5 px-4 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-rose-600" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full py-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                Save
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default Profile;
