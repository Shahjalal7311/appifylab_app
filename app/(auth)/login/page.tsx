'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '@/context/AuthContext';
import { LoginFormValues } from '@/types';
import Input from '@/app/components/Input';
import Button from '@/app/components/Button';

export default function LoginPage() {
  const { login } = useAuth();
  const [rememberMe, setRememberMe] = useState(true);
  const [serverError, setServerError] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(data: LoginFormValues) {
    setServerError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Login failed');
      login(json.data.access_token);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Login failed');
    }
  }

  return (
    <section className="_social_login_wrapper _layout_main_wrapper">
      <div className="_shape_one">
        <Image src="/images/shape1.svg" alt="" width={300} height={300} className="_shape_img" />
      </div>
      <div className="_shape_two">
        <Image src="/images/shape2.svg" alt="" width={200} height={200} className="_shape_img" />
      </div>
      <div className="_shape_three">
        <Image src="/images/shape3.svg" alt="" width={200} height={200} className="_shape_img" />
      </div>

      <div className="_social_login_wrap">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_login_left">
                <div className="_social_login_left_image">
                  <Image src="/images/login.png" alt="Login illustration" width={633} height={500} className="_left_img" priority />
                </div>
              </div>
            </div>

            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_login_content">

                <div className="_social_login_left_logo _mar_b28">
                  <Image src="/images/logo.svg" alt="Buddy Script" width={161} height={40} className="_left_logo" />
                </div>

                <p className="_social_login_content_para _mar_b8">Welcome back</p>
                <h4 className="_social_login_content_title _titl4 _mar_b50">Login to your account</h4>

                {serverError && (
                  <p style={{ color: '#e53e3e', marginBottom: 16, fontSize: 14 }}>{serverError}</p>
                )}

                <button type="button" className="_social_login_content_btn _mar_b40">
                  <Image src="/images/google.svg" alt="Google" width={20} height={20} className="_google_img" />
                  <span>Or sign-in with google</span>
                </button>

                <div className="_social_login_content_bottom_txt _mar_b40">
                  <span>Or</span>
                </div>

                <form className="_social_login_form" onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <Controller
                          name="email"
                          control={control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <Input
                              {...field}
                              label="Email"
                              type="email"
                              error={!!errors.email}
                            />
                          )}
                        />
                        {errors.email && <div className="invalid-feedback">Email is required.</div>}
                      </div>
                    </div>

                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <Controller
                          name="password"
                          control={control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <Input
                              {...field}
                              label="Password"
                              type="password"
                              error={!!errors.password}
                            />
                          )}
                        />
                        {errors.password && <div className="invalid-feedback">Password is required.</div>}
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                      <div className="form-check _social_login_form_check">
                        <input
                          className="form-check-input _social_login_form_check_input"
                          type="radio"
                          name="flexRadioDefault"
                          id="flexRadioDefault2"
                          checked={rememberMe}
                          onChange={() => setRememberMe(!rememberMe)}
                        />
                        <label className="form-check-label _social_login_form_check_label" htmlFor="flexRadioDefault2">
                          Remember me
                        </label>
                      </div>
                    </div>
                    <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                      <div className="_social_login_form_left">
                        <p className="_social_login_form_left_para">Forgot password?</p>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_login_form_btn _mar_t40 _mar_b60">
                        <Button type="submit" className="_social_login_form_btn_link _btn1" disabled={isSubmitting}>
                          {isSubmitting ? 'Logging in…' : 'Login now'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </form>

                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_bottom_txt">
                      <p className="_social_login_bottom_txt_para">
                        Dont have an account?{' '}
                        <Link href="/register">Create New Account</Link>
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
