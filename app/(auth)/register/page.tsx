'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm, Controller } from 'react-hook-form';
import { RegisterFormValues } from '@/types';
import Input from '@/app/components/Input';
import Button from '@/app/components/Button';

export default function RegisterPage() {
  const router = useRouter();
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: { first_name: '', last_name: '', email: '', password: '', password_confirmation: '' },
  });

  const password = watch('password');

  async function onSubmit(data: RegisterFormValues) {
    setServerError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ first_name: data.first_name, last_name: data.last_name, email: data.email, password: data.password, password_confirmation: data.password_confirmation }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Registration failed');
      router.push('/login');
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Registration failed');
    }
  }

  return (
    <section className="_social_registration_wrapper _layout_main_wrapper">
      <div className="_shape_one">
        <Image src="/images/shape1.svg" alt="" width={300} height={300} className="_shape_img" />
      </div>
      <div className="_shape_two">
        <Image src="/images/shape2.svg" alt="" width={200} height={200} className="_shape_img" />
      </div>
      <div className="_shape_three">
        <Image src="/images/shape3.svg" alt="" width={200} height={200} className="_shape_img" />
      </div>

      <div className="_social_registration_wrap">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_registration_right">
                <div className="_social_registration_right_image">
                  <Image src="/images/registration.png" alt="Registration illustration" width={633} height={500} priority />
                </div>
              </div>
            </div>

            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_registration_content">

                <div className="_social_registration_right_logo _mar_b28">
                  <Image src="/images/logo.svg" alt="Buddy Script" width={161} height={40} className="_right_logo" />
                </div>

                <p className="_social_registration_content_para _mar_b8">Get Started Now</p>
                <h4 className="_social_registration_content_title _titl4 _mar_b50">Registration</h4>

                {serverError && (
                  <p style={{ color: '#e53e3e', marginBottom: 16, fontSize: 14 }}>{serverError}</p>
                )}

                <button type="button" className="_social_registration_content_btn _mar_b40">
                  <Image src="/images/google.svg" alt="Google" width={20} height={20} className="_google_img" />
                  <span>Register with google</span>
                </button>

                <div className="_social_registration_content_bottom_txt _mar_b40">
                  <span>Or</span>
                </div>

                <form className="_social_registration_form" onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <Controller
                          name="first_name"
                          control={control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <Input
                              {...field}
                              label="First Name"
                              type="text"
                              error={!!errors.first_name}
                            />
                          )}
                        />
                        {errors.first_name && <div className="invalid-feedback">First name is required.</div>}
                      </div>
                    </div>

                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <Controller
                          name="last_name"
                          control={control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <Input
                              {...field}
                              label="Last Name"
                              type="text"
                              error={!!errors.last_name}
                            />
                          )}
                        />
                        {errors.last_name && <div className="invalid-feedback">Last name is required.</div>}
                      </div>
                    </div>

                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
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
                      <div className="_social_registration_form_input _mar_b14">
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

                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <Controller
                          name="password_confirmation"
                          control={control}
                          rules={{ required: true, validate: value => value === password || 'Passwords do not match.' }}
                          render={({ field }) => (
                            <Input
                              {...field}
                              label="Repeat Password"
                              type="password"
                              error={!!errors.password_confirmation}
                            />
                          )}
                        />
                        {errors.password_confirmation && (
                          <div className="invalid-feedback">
                            {errors.password_confirmation.message || 'Repeat password is required.'}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-12 col-xl-12 col-md-12 col-sm-12">
                      <div className="form-check _social_registration_form_check">
                        <input
                          className="form-check-input _social_registration_form_check_input"
                          type="radio"
                          name="flexRadioDefault"
                          id="flexRadioDefault2"
                          checked={agreeTerms}
                          onChange={() => setAgreeTerms(!agreeTerms)}
                        />
                        <label className="form-check-label _social_registration_form_check_label" htmlFor="flexRadioDefault2">
                          I agree to terms &amp; conditions
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                        <Button type="submit" className="_social_registration_form_btn_link _btn1" disabled={isSubmitting}>
                          {isSubmitting ? 'Registering…' : 'Register now'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </form>

                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_bottom_txt">
                      <p className="_social_registration_bottom_txt_para">
                        Already have an account?{' '}
                        <Link href="/login">Login</Link>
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
