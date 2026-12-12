'use client';
/* PRIN-25 Pay SVAI v1 (12-11, 7C T24). Step 5 of the principal setup.
   After the school submits (PRIN-24), SVAI makes the invoice and emails it to the principal with a payment link (EximPe).
   This page shows the invoice summary and whether SVAI has received the payment. When paid, the box turns green
   and the school's teachers are asked to set up the student test computers (Step 6).
   Draft: sample numbers; price per student is set by SVAI for each school (SVAI admin). */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';

const INV = { no: 'SVAI-2027-0012', date: '12 Dec 2026', email: 'anita.rao@dpsbe.edu.in', students: 186, rate: 4200, due: '5 January 2027' };
const inr = (n: number) => '₹ ' + n.toLocaleString('en-IN');

export default function PaySvai() {
  const [paid, setPaid] = useState(false);
  const [msg, setMsg] = useState('');
  const total = INV.students * INV.rate;
  return (
    <div className="tplan pay">
      <h2>SVAI <em>Payment</em></h2>
      <p className="welcome">Step 5. Your school is submitted. SVAI has made your invoice and emailed it to you with a payment link.</p>
      <div className="tpgrid paygrid">
        <div className="box">
          <h4>Your invoice <span className={'paybadge ' + (paid ? 'ok' : 'wait')}>{paid ? 'Paid ✓' : 'Waiting for payment'}</span></h4>
          <table className="tst payt"><tbody>
            <tr><td>Invoice number</td><td><b>{INV.no}</b></td></tr>
            <tr><td>Date</td><td>{INV.date}</td></tr>
            <tr><td>Students</td><td>{INV.students}</td></tr>
            <tr><td>Price per student</td><td>{inr(INV.rate)} <small>(set for your school)</small></td></tr>
            <tr className="sum"><td>Total</td><td><b>{inr(total)}</b></td></tr>
            <tr><td>Please pay by</td><td>{INV.due}</td></tr>
          </tbody></table>
          <button className="mini2" onClick={() => setMsg('Invoice emailed again to ' + INV.email + '.')}>Email me the invoice again</button>
        </div>
        <div className="box paysteps">
          <h4>How to pay</h4>
          <ol>
            <li><b>Open the email from SVAI</b> sent to {INV.email}. It has your invoice and a payment link.</li>
            <li><b>Click the payment link</b> and pay by card or bank transfer.</li>
            <li><b>SVAI confirms your payment.</b> The box below turns green, usually within one working day.</li>
            <li><b>Then Step 6 starts:</b> your teachers are asked to set up the student test computers. You can follow this from your dashboard.</li>
          </ol>
          <p className="tshint">Can&rsquo;t find the email? Check your spam folder, use &ldquo;Email me the invoice again&rdquo;, or use Message SVAI.</p>
        </div>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (paid ? 'ok' : 'bad')}>{paid
          ? '✓ Payment received. Your teachers are now asked to set up the student test computers.'
          : <>Your invoice and payment link are in your email. <b>Payment not received yet.</b> <i className="tsturn">This will turn green when your payment has reached SVAI.</i></>}</span>
        <span className="fmsg" role="status">{msg}</span>
        {paid ? <Link className="btn gold" href="/principal/computers">Go to Step 6: Computers <Arrow /></Link>
          : <button className="btn gold" onClick={() => setMsg('')}>Go to Step 6: Computers <Arrow /></button>}
      </div>
      <button className="mini2 rsprev" onClick={() => setPaid(p => !p)}>{paid ? 'Preview: show not paid' : 'Preview: show paid'}</button>
    </div>
  );
}
