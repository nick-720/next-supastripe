"use server";

import { redirect } from "next/navigation";
import { encodedRedirect } from "@/utils/redirect";
import { createSupabaseClient } from "@/utils/supabase/server";

export const signInAction = async (formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // TODO: Create Supabase client
  // TODO: Call auth.signInWithPassword with email and password
  // TODO: Handle error with encodedRedirect("error", "/sign-in", error.message)
  // TODO: Redirect to /protected on success

  const client = await createSupabaseClient();
  const { error } = await client.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    return encodedRedirect("error", "/sign-in", error.message);
  }

  return redirect("/protected");
};

export const signUpAction = async (formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // TODO: Create Supabase client
  // TODO: Build redirect URL for email confirmation
  // TODO: Call auth.signUp with email, password, and emailRedirectTo option
  // TODO: Handle error with encodedRedirect("error", "/sign-up", error.message)
  // TODO: Redirect to /protected on success

  const client = await createSupabaseClient();
  const url = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}/protected` : "http://localhost:3000/protected";
  
  const { error } = await client.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: url,
    },
  });

  if (error) {
    return encodedRedirect("error", "/sign-up", error.message);
  }

  console.log("Sign up attempt:", email);
  return encodedRedirect("success", "/protected", "Signed up successfully. Please check your email to confirm your account.");
};

export const signOutAction = async () => {
  // TODO: Create Supabase client
  // TODO: Call auth.signOut()
  // TODO: Redirect to /sign-in

  const client = await createSupabaseClient();
  await client.auth.signOut();

  return redirect("/sign-in");
};
